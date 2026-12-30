# BioDex — Data Contract (Single Source of Truth)

All TypeScript interfaces, Zod validation schemas, IndexedDB (`Dexie.js`) tables, Vision LLM JSON responses, and UI components MUST conform strictly to this contract.

## 1. Core TypeScript Interfaces (`types/biodex.ts`)

```ts
export type Kingdom = "Fauna" | "Flora" | "Fungi";

export type IUCNCode = "LC" | "NT" | "VU" | "EN" | "CR" | "EW" | "EX" | "DD" | "NE";

export interface BioDexStats {
  size: number;      // 0-100 relative physical scale
  speed: number;     // 0-100 mobility (or growth/spread speed for flora/fungi)
  defense: number;   // 0-100 armor, thorns, camouflage, environmental hardiness
  danger: number;    // 0-100 venom, toxicity, bite/sting hazard to humans
  lifespan: number;  // 0-100 longevity index
  rarity: number;    // 0-100 scarcity / conservation rarity
}

export interface FieldNote {
  label: string;     // e.g., "Overview", "Behavior", "Defense", "Ecology"
  text: string;      // 1-2 punchy sentences, max 160 chars
}

export interface RelatedStage {
  name: string;
  scientificName?: string;
  stageLabel: string; // e.g., "Larva", "Pupa", "Adult" OR "Genus Cousin"
  note: string;       // short 3-6 word caption
}

export interface HabitatLocation {
  region: string;       // e.g., "Indian Subcontinent", "Southeast Asia"
  biome: string;        // e.g., "Tropical Rainforest", "Urban Gardens"
  seasonOrNotes: string;// e.g., "Year-round, peak post-monsoon"
}

export interface LanguageTranslation {
  langCode: string;      // ISO 639-1: "en", "hi", "te", "es", "ja", "fr", "de", "zh"
  langName: string;      // e.g., "Telugu", "Japanese"
  localName: string;     // Native script name
  romanization?: string; // Optional pronunciation guide for non-Latin scripts
  categoryLocal?: string;// Translated short category, e.g., "Flame Tiger"
}

export interface NameOriginPart {
  part: string;          // e.g., "Nepenthes" or "tigris"
  originLanguage: string;// e.g., "Ancient Greek", "Latin"
  meaning: string;       // e.g., "banishing sorrow"
}

export interface BioDexEntry {
  id: string;                     // URL-safe slug of scientificName (e.g., "panthera-tigris")
  dexNumber: number;              // Assigned sequentially on local save (displayed as #0001)
  commonName: string;             // Primary English common name
  scientificName: string;         // Binomial Latin name
  category: string;               // 2-3 word Pokédex-style title (e.g., "Apex Feline", "Pitcher Plant")
  kingdom: Kingdom;
  taxonomy: {
    family: string;
    order: string;
  };
  tags: string[];                 // 2-3 badges (e.g., ["Mammal", "Carnivorous", "Nocturnal"])
  threats: string[];              // 2-3 ecological threats/predators (like Weaknesses)
  measurements: {
    heightOrLength: string;       // e.g., "2.7 - 3.1 m"
    weightOrSpread: string;       // e.g., "180 - 260 kg"
    lifespan: string;             // e.g., "10 - 15 yrs"
  };
  conservationStatus: {
    code: IUCNCode;
    label: string;                // e.g., "Endangered", "Least Concern"
  };
  stats: BioDexStats;
  fieldNotes: FieldNote[];        // Exactly 2-3 short entries
  evolutionOrRelatives: {
    mode: "lifecycle" | "relatives";
    items: RelatedStage[];        // 2-3 items
  };
  habitats: HabitatLocation[];    // 2-4 entries
  translations: LanguageTranslation[];
  nameOrigin: NameOriginPart[];   // 2-3 etymology parts
  images: {
    userPhotoDataUrl?: string;    // Compressed base64 JPEG from user's camera
    referenceUrl?: string;        // Verified photo from iNaturalist (if found)
    attribution?: string;         // Photo credit from iNaturalist
  };
  confidence: number;             // 0.0 to 1.0
  safetyWarning?: string;         // Required if danger >= 50 or kingdom === "Fungi"
  discoveredAt: string;           // ISO 8601 timestamp
  isStarterMock?: boolean;        // True for bundled sample entries
}
```

## 2. API Contract (`POST /api/identify`)

### Request Body
```ts
export interface IdentifyRequest {
  imageBase64?: string;        // Compressed data URL or raw base64 JPEG (<= 500KB)
  queryName?: string;          // Optional text search fallback if no image is sent
  preferredLanguages: string[];// Default: ["en", "hi", "te", "es", "ja", "fr"]
}
```
At least one of `imageBase64` or `queryName` must be provided.

### Success Response (200 OK)
```ts
export type IdentifyResponse =
  | {
      isOrganism: true;
      entry: Omit<BioDexEntry, "dexNumber" | "discoveredAt">;
      enrichmentSource: "inaturalist" | "llm-only";
    }
  | {
      isOrganism: false;
      reason: string; // Playful user-facing message explaining what was seen instead
    };
```

## 3. Vision LLM Strict JSON Prompt Rules
The server route `/api/identify` MUST instruct the LLM to:
- Return ONLY valid JSON matching the `IdentifyResponse` Zod schema (no markdown fences, no prose).
- First decide `isOrganism`: set `false` for inanimate objects, vehicles, screenshots of fictional characters, or human portraits.
- Never fabricate impossible measurements; use well-established real-world ranges.
- Keep every `fieldNotes[].text` punchy, vivid, and accurate (1–2 sentences, under 160 characters).
- Always populate translations for all requested `preferredLanguages`, including romanization for non-Latin scripts (Hindi, Telugu, Japanese, Korean, Mandarin, Arabic).
- For `evolutionOrRelatives`: use `mode: "lifecycle"` for organisms with distinct visible stages (butterflies, frogs, beetles, flowering plants/seeds) and `mode: "relatives"` for mammals/birds/trees (listing 2–3 closely related species in the same genus/family).

## 4. iNaturalist Enrichment Rules (`lib/inaturalist.ts`)
- Query `https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(scientificName)}&per_page=1` with a strict `3000ms` `AbortController` timeout.
- If a matching taxon is found:
  - Attach `default_photo.medium_url` as `images.referenceUrl` and `default_photo.attribution` as `images.attribution`.
  - If `conservation_status?.status` maps to a valid IUCN code, overwrite `conservationStatus` with the verified iNaturalist value.
- Never throw or block the response if iNaturalist is unreachable or returns zero results.

## 5. Local Storage Schema (`lib/db.ts` via Dexie.js)
- Database name: `BioDexDB`
- Table `entries`: primary key `id`, indexed fields `dexNumber`, `kingdom`, `discoveredAt`, `commonName`.
- User preferences (`preferredLanguage`, `soundEnabled`) stored in `localStorage` under `biodex_prefs_v1`.
