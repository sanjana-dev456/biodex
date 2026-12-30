import type { IUCNCode, Kingdom } from "@/types/biodex";

export interface PillStyle {
  bg: string;
  text: string;
}

const TAG_RULES: Array<{ match: string[]; style: PillStyle }> = [
  { match: ["flora", "plant", "tree", "vine", "herb", "flower", "pitcher"], style: { bg: "#4CAF50", text: "#1C1F1D" } },
  { match: ["mammal", "fauna", "feline", "canine", "primate"], style: { bg: "#F4A261", text: "#1C1F1D" } },
  { match: ["bird", "flying", "migratory", "avian", "raptor"], style: { bg: "#64B5F6", text: "#1C1F1D" } },
  { match: ["aquatic", "marine", "freshwater", "fish", "amphibious"], style: { bg: "#29B6F6", text: "#1C1F1D" } },
  { match: ["insect", "pollinator", "arthropod", "butterfly", "beetle"], style: { bg: "#AED581", text: "#1C1F1D" } },
  { match: ["reptile", "amphibian", "snake", "lizard", "frog"], style: { bg: "#26A69A", text: "#FFFFFF" } },
  { match: ["fungi", "fungus", "mushroom", "spore", "lichen"], style: { bg: "#8D6E63", text: "#FFFFFF" } },
  { match: ["venomous", "toxic", "poisonous"], style: { bg: "#AB47BC", text: "#FFFFFF" } },
  { match: ["carnivorous", "predator", "apex", "hunter"], style: { bg: "#EF5350", text: "#FFFFFF" } },
  { match: ["nocturnal", "crepuscular", "cave"], style: { bg: "#37474F", text: "#FFFFFF" } },
  { match: ["medicinal", "edible", "sacred", "canopy", "epiphyte"], style: { bg: "#66BB6A", text: "#1C1F1D" } },
  { match: ["endangered", "rare", "threatened", "vulnerable", "critical"], style: { bg: "#D84315", text: "#FFFFFF" } },
];

export function getTagStyle(tag: string): PillStyle {
  const lower = tag.toLowerCase();
  for (const rule of TAG_RULES) {
    if (rule.match.some((kw) => lower.includes(kw))) {
      return rule.style;
    }
  }
  return { bg: "#CFD8DC", text: "#1C1F1D" };
}

export function getKingdomStyle(kingdom: Kingdom): PillStyle {
  switch (kingdom) {
    case "Fauna":
      return { bg: "#F4A261", text: "#1C1F1D" };
    case "Flora":
      return { bg: "#4CAF50", text: "#1C1F1D" };
    case "Fungi":
      return { bg: "#8D6E63", text: "#FFFFFF" };
  }
}

export function getIUCNStyle(code: IUCNCode): PillStyle {
  switch (code) {
    case "LC":
      return { bg: "#2E7D32", text: "#FFFFFF" };
    case "NT":
      return { bg: "#AED581", text: "#1C1F1D" };
    case "VU":
      return { bg: "#F4A261", text: "#1C1F1D" };
    case "EN":
      return { bg: "#D84315", text: "#FFFFFF" };
    case "CR":
      return { bg: "#E53935", text: "#FFFFFF" };
    case "EW":
    case "EX":
      return { bg: "#1C1F1D", text: "#FFFFFF" };
    default:
      return { bg: "#CFD8DC", text: "#1C1F1D" };
  }
}

export function formatDexNumber(num: number): string {
  return `#${String(num).padStart(4, "0")}`;
}
