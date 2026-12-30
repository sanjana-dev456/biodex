import { z } from "zod";
import { DEFAULT_PREFERRED_LANGUAGES } from "@/types/biodex";

export const KingdomSchema = z.enum(["Fauna", "Flora", "Fungi"]);

export const IUCNCodeSchema = z.enum([
  "LC",
  "NT",
  "VU",
  "EN",
  "CR",
  "EW",
  "EX",
  "DD",
  "NE",
]);

export const BioDexStatsSchema = z.object({
  size: z.number().min(0).max(100),
  speed: z.number().min(0).max(100),
  defense: z.number().min(0).max(100),
  danger: z.number().min(0).max(100),
  lifespan: z.number().min(0).max(100),
  rarity: z.number().min(0).max(100),
});

export const FieldNoteSchema = z.object({
  label: z.string().min(1).max(32),
  text: z.string().min(1).max(200),
});

export const RelatedStageSchema = z.object({
  name: z.string().min(1).max(80),
  scientificName: z.string().max(100).optional(),
  stageLabel: z.string().min(1).max(40),
  note: z.string().min(1).max(80),
});

export const HabitatLocationSchema = z.object({
  region: z.string().min(1).max(80),
  biome: z.string().min(1).max(80),
  seasonOrNotes: z.string().min(1).max(100),
});

export const LanguageTranslationSchema = z.object({
  langCode: z.string().min(2).max(10),
  langName: z.string().min(1).max(40),
  localName: z.string().min(1).max(80),
  romanization: z.string().max(100).optional(),
  categoryLocal: z.string().max(80).optional(),
});

export const NameOriginPartSchema = z.object({
  part: z.string().min(1).max(60),
  originLanguage: z.string().min(1).max(40),
  meaning: z.string().min(1).max(100),
});

export const BioDexEntryPayloadSchema = z.object({
  id: z.string().min(1).max(100),
  commonName: z.string().min(1).max(80),
  scientificName: z.string().min(1).max(100),
  category: z.string().min(1).max(60),
  kingdom: KingdomSchema,
  taxonomy: z.object({
    family: z.string().min(1).max(80),
    order: z.string().min(1).max(80),
  }),
  tags: z.array(z.string().min(1).max(30)).min(1).max(5),
  threats: z.array(z.string().min(1).max(40)).min(1).max(5),
  measurements: z.object({
    heightOrLength: z.string().min(1).max(60),
    weightOrSpread: z.string().min(1).max(60),
    lifespan: z.string().min(1).max(60),
  }),
  conservationStatus: z.object({
    code: IUCNCodeSchema,
    label: z.string().min(1).max(40),
  }),
  stats: BioDexStatsSchema,
  fieldNotes: z.array(FieldNoteSchema).min(2).max(4),
  evolutionOrRelatives: z.object({
    mode: z.enum(["lifecycle", "relatives"]),
    items: z.array(RelatedStageSchema).min(2).max(3),
  }),
  habitats: z.array(HabitatLocationSchema).min(1).max(5),
  translations: z.array(LanguageTranslationSchema).min(1).max(12),
  nameOrigin: z.array(NameOriginPartSchema).min(1).max(4),
  images: z
    .object({
      userPhotoDataUrl: z.string().optional(),
      referenceUrl: z.string().optional(),
      attribution: z.string().optional(),
    })
    .default({}),
  confidence: z.number().min(0).max(1),
  safetyWarning: z.string().max(260).optional(),
  isStarterMock: z.boolean().optional(),
});

export const IdentifyRequestSchema = z
  .object({
    imageBase64: z.string().min(20).max(900_000).optional(),
    queryName: z.string().trim().min(2).max(100).optional(),
    preferredLanguages: z
      .array(z.string().min(2).max(8))
      .min(1)
      .max(10)
      .default(DEFAULT_PREFERRED_LANGUAGES),
  })
  .refine((val) => Boolean(val.imageBase64 || val.queryName), {
    message: "Provide either a specimen photo or a species name to search.",
  });

export const IdentifyLLMOutputSchema = z.discriminatedUnion("isOrganism", [
  z.object({
    isOrganism: z.literal(true),
    entry: BioDexEntryPayloadSchema,
  }),
  z.object({
    isOrganism: z.literal(false),
    reason: z.string().min(4).max(240),
  }),
]);

export function stripCodeFences(raw: string): string {
  const trimmed = raw.trim();
  const fenceMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fenceMatch && fenceMatch[1]) {
    return fenceMatch[1].trim();
  }
  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }
  return trimmed;
}

export function slugifyScientificName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
