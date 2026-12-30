export type Kingdom = "Fauna" | "Flora" | "Fungi";

export type IUCNCode =
  | "LC"
  | "NT"
  | "VU"
  | "EN"
  | "CR"
  | "EW"
  | "EX"
  | "DD"
  | "NE";

export interface BioDexStats {
  size: number;     // 0-100 relative physical scale
  speed: number;    // 0-100 mobility (or growth/spread speed for flora/fungi)
  defense: number;  // 0-100 armor, thorns, camouflage, environmental hardiness
  danger: number;   // 0-100 venom, toxicity, bite/sting hazard to humans
  lifespan: number; // 0-100 longevity index
  rarity: number;   // 0-100 scarcity / conservation rarity
}

export interface FieldNote {
  label: string; // e.g., "Overview", "Behavior", "Defense", "Ecology"
  text: string;  // 1-2 punchy sentences, max 160 chars
}

export interface RelatedStage {
  name: string;
  scientificName?: string;
  stageLabel: string; // e.g., "Larva", "Pupa", "Adult" OR "Genus Cousin"
  note: string;       // short 3-6 word caption
}

export interface HabitatLocation {
  region: string;        // e.g., "Indian Subcontinent", "Southeast Asia"
  biome: string;         // e.g., "Tropical Rainforest", "Urban Gardens"
  seasonOrNotes: string; // e.g., "Year-round, peak post-monsoon"
}

export interface LanguageTranslation {
  langCode: string;       // ISO 639-1: "en", "hi", "te", "es", "ja", "fr", "de", "zh"
  langName: string;       // e.g., "Telugu", "Japanese"
  localName: string;      // Native script name
  romanization?: string;  // Optional pronunciation guide for non-Latin scripts
  categoryLocal?: string; // Translated short category
}

export interface NameOriginPart {
  part: string;           // e.g., "Nepenthes" or "tigris"
  originLanguage: string; // e.g., "Ancient Greek", "Latin"
  meaning: string;        // e.g., "banishing sorrow"
}

export interface BioDexEntry {
  id: string;                     // URL-safe slug of scientificName
  dexNumber: number;              // Assigned sequentially on local save
  commonName: string;             // Primary English common name
  scientificName: string;         // Binomial Latin name
  category: string;               // 2-3 word Pokédex-style title
  kingdom: Kingdom;
  taxonomy: {
    family: string;
    order: string;
  };
  tags: string[];                 // 2-3 badges
  threats: string[];              // 2-3 ecological threats/predators
  measurements: {
    heightOrLength: string;
    weightOrSpread: string;
    lifespan: string;
  };
  conservationStatus: {
    code: IUCNCode;
    label: string;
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
    userPhotoDataUrl?: string;
    referenceUrl?: string;
    attribution?: string;
  };
  confidence: number;             // 0.0 to 1.0
  safetyWarning?: string;         // Required if danger >= 50 or kingdom === "Fungi"
  discoveredAt: string;           // ISO 8601 timestamp
  isStarterMock?: boolean;
}

export interface IdentifyRequest {
  imageBase64?: string;
  queryName?: string;
  preferredLanguages: string[];
}

export type IdentifyResponse =
  | {
      isOrganism: true;
      entry: Omit<BioDexEntry, "dexNumber" | "discoveredAt">;
      enrichmentSource: "inaturalist" | "llm-only";
    }
  | {
      isOrganism: false;
      reason: string;
    };

export interface UserPrefs {
  preferredLanguage: string;
  soundEnabled: boolean;
}

export const SUPPORTED_LANGUAGES = [
  { code: "en", name: "English", native: "EN" },
  { code: "hi", name: "Hindi", native: "हिं" },
  { code: "te", name: "Telugu", native: "తె" },
  { code: "es", name: "Spanish", native: "ES" },
  { code: "ja", name: "Japanese", native: "日" },
  { code: "fr", name: "French", native: "FR" },
] as const;

export const DEFAULT_PREFERRED_LANGUAGES = ["en", "hi", "te", "es", "ja", "fr"];
