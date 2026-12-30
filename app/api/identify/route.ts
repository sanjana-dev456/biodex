import { NextRequest, NextResponse } from "next/server";
import { getVisionEnv } from "@/lib/envStatus";
import { fetchINaturalistEnrichment } from "@/lib/inaturalist";
import {
  IdentifyLLMOutputSchema,
  IdentifyRequestSchema,
  slugifyScientificName,
  stripCodeFences,
} from "@/lib/schemas";
import type { IdentifyResponse } from "@/types/biodex";

function buildSystemPrompt(preferredLanguages: string[]): string {
  const langList = preferredLanguages.join(", ");
  return [
    "You are BioDex, an expert field biologist and taxonomist powering a pocket field-guide scanner.",
    "STRICT OUTPUT RULE: Return ONLY a single valid JSON object. NO markdown code fences, NO commentary, NO prose before or after the JSON.",
    "FIRST decide isOrganism:",
    "- Set isOrganism: false for inanimate objects, vehicles, food dishes, buildings, screens/fictional characters, or human portraits.",
    "- When false, return: {\"isOrganism\": false, \"reason\": \"<playful, concise 1-sentence scanner message explaining what was seen instead>\"}.",
    "When true, return: {\"isOrganism\": true, \"entry\": { ... }} conforming EXACTLY to this structure:",
    "{",
    '  "id": "lowercase-slug-of-scientific-name",',
    '  "commonName": "English common name",',
    '  "scientificName": "Binomial Latin name",',
    '  "category": "2-3 word Pokédex-style title",',
    '  "kingdom": "Fauna" | "Flora" | "Fungi",',
    '  "taxonomy": { "family": "...", "order": "..." },',
    '  "tags": ["2-3 concise ecological badges"],',
    '  "threats": ["2-3 ecological threats or predators"],',
    '  "measurements": { "heightOrLength": "...", "weightOrSpread": "...", "lifespan": "..." },',
    '  "conservationStatus": { "code": "LC"|"NT"|"VU"|"EN"|"CR"|"EW"|"EX"|"DD"|"NE", "label": "..." },',
    '  "stats": { "size": 0-100, "speed": 0-100, "defense": 0-100, "danger": 0-100, "lifespan": 0-100, "rarity": 0-100 },',
    '  "fieldNotes": [{ "label": "Overview", "text": "..." }, { "label": "Behavior"|"Defense"|"Digestion", "text": "..." }, { "label": "Ecology", "text": "..." }],',
    '  "evolutionOrRelatives": { "mode": "lifecycle"|"relatives", "items": [{ "name": "...", "scientificName": "...", "stageLabel": "...", "note": "3-6 word caption" }] },',
    '  "habitats": [{ "region": "...", "biome": "...", "seasonOrNotes": "..." }],',
    '  "translations": [{ "langCode": "en", "langName": "English", "localName": "...", "romanization": "optional", "categoryLocal": "..." }],',
    '  "nameOrigin": [{ "part": "...", "originLanguage": "...", "meaning": "..." }],',
    '  "images": {},',
    '  "confidence": 0.0-1.0,',
    '  "safetyWarning": "Required if stats.danger >= 50 or kingdom === Fungi"',
    "}",
    "RULES:",
    "- Never fabricate impossible measurements; use well-established real-world ranges.",
    "- Keep every fieldNotes[].text punchy, vivid, and accurate (1-2 sentences, under 160 characters).",
    `- Always populate translations for ALL requested preferredLanguages: [${langList}]. Include romanization for non-Latin scripts (hi, te, ja, ko, zh, ar).`,
    '- For evolutionOrRelatives: use mode: "lifecycle" for organisms with distinct visible stages (butterflies, frogs, beetles, flowering plants/seeds, fungi) and mode: "relatives" for mammals/birds/trees/reptiles (listing 2-3 closely related species in the same genus/family).',
  ].join("\n");
}

interface ChatCompletionPayload {
  choices?: Array<{
    message?: {
      content?: string | Array<{ type?: string; text?: string }>;
    };
  }>;
  error?: { message?: string };
}

function extractMessageText(data: ChatCompletionPayload): string {
  const content = data.choices?.[0]?.message?.content;
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .filter((part) => typeof part.text === "string")
      .map((part) => part.text)
      .join("\n");
  }
  return "";
}

export async function POST(request: NextRequest) {
  const env = getVisionEnv();
  if (!env.configured) {
    return NextResponse.json(
      {
        error:
          "Live scanning is not configured yet. Add VISION_API_BASE_URL, VISION_API_KEY, and VISION_MODEL to .env.local — or explore the 5 built-in Starter Specimens right away.",
        code: "ENV_MISSING",
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsedReq = IdentifyRequestSchema.safeParse(body);
  if (!parsedReq.success) {
    return NextResponse.json(
      {
        error:
          parsedReq.error.issues[0]?.message ??
          "Invalid identification request.",
      },
      { status: 400 }
    );
  }

  const { imageBase64, queryName, preferredLanguages } = parsedReq.data;

  const userContent: Array<
    | { type: "text"; text: string }
    | { type: "image_url"; image_url: { url: string } }
  > = [];

  if (imageBase64) {
    const normalizedUrl = imageBase64.startsWith("data:")
      ? imageBase64
      : `data:image/jpeg;base64,${imageBase64}`;
    userContent.push({
      type: "text",
      text: `Identify the organism in this photo and return strict BioDex JSON. Preferred languages: ${preferredLanguages.join(", ")}.`,
    });
    userContent.push({
      type: "image_url",
      image_url: { url: normalizedUrl },
    });
  } else {
    userContent.push({
      type: "text",
      text: `Look up the real biological organism named "${queryName}" and return strict BioDex JSON. If it is not a real biological organism (e.g., fictional character, object, gadget, food dish), set isOrganism: false with a playful reason. Preferred languages: ${preferredLanguages.join(", ")}.`,
    });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 35_000);

  let llmText = "";
  try {
    const response = await fetch(`${env.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.apiKey}`,
      },
      body: JSON.stringify({
        model: env.model,
        temperature: 0.2,
        messages: [
          { role: "system", content: buildSystemPrompt(preferredLanguages) },
          { role: "user", content: imageBase64 ? userContent : userContent[0].type === "text" ? userContent[0].text : "" },
        ],
      }),
      signal: controller.signal,
    });

    const data = (await response.json()) as ChatCompletionPayload;

    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            data.error?.message ??
            `Vision provider returned HTTP ${response.status}. Check your .env.local credentials.`,
          code: "PROVIDER_ERROR",
        },
        { status: 502 }
      );
    }

    llmText = extractMessageText(data);
  } catch (err) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    return NextResponse.json(
      {
        error: isAbort
          ? "Scanner timed out waiting for the vision model. Please try again."
          : "Could not reach the configured VISION_API_BASE_URL.",
        code: "NETWORK_ERROR",
      },
      { status: 504 }
    );
  } finally {
    clearTimeout(timer);
  }

  const cleanedJson = stripCodeFences(llmText);
  let rawParsed: unknown;
  try {
    rawParsed = JSON.parse(cleanedJson);
  } catch {
    return NextResponse.json(
      {
        error: "The vision model returned malformed JSON. Please retry the scan.",
        code: "PARSE_ERROR",
      },
      { status: 502 }
    );
  }

  const validated = IdentifyLLMOutputSchema.safeParse(rawParsed);
  if (!validated.success) {
    return NextResponse.json(
      {
        error: "The model response did not match the BioDex data contract. Please try again.",
        code: "SCHEMA_ERROR",
        details: validated.error.issues.slice(0, 3).map((i) => `${i.path.join(".")}: ${i.message}`),
      },
      { status: 502 }
    );
  }

  if (!validated.data.isOrganism) {
    const nonOrg: IdentifyResponse = {
      isOrganism: false,
      reason: validated.data.reason,
    };
    return NextResponse.json(nonOrg);
  }

  const entry = validated.data.entry;
  const safeId = slugifyScientificName(entry.scientificName || entry.id || entry.commonName);

  const enrichment = await fetchINaturalistEnrichment(entry.scientificName);

  const mergedSafetyWarning =
    entry.safetyWarning ??
    (entry.stats.danger >= 50 || entry.kingdom === "Fungi"
      ? "Educational tool only — never eat wild flora/fungi or handle wildlife based on app ID."
      : undefined);

  const result: IdentifyResponse = {
    isOrganism: true,
    enrichmentSource: enrichment ? "inaturalist" : "llm-only",
    entry: {
      ...entry,
      id: safeId || entry.id,
      conservationStatus:
        enrichment?.conservationStatus ?? entry.conservationStatus,
      safetyWarning: mergedSafetyWarning,
      images: {
        userPhotoDataUrl: imageBase64
          ? imageBase64.startsWith("data:")
            ? imageBase64
            : `data:image/jpeg;base64,${imageBase64}`
          : undefined,
        referenceUrl: enrichment?.referenceUrl ?? entry.images.referenceUrl,
        attribution: enrichment?.attribution ?? entry.images.attribution,
      },
    },
  };

  return NextResponse.json(result);
}
