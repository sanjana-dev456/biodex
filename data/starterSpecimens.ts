import type { BioDexEntry } from "@/types/biodex";

export const STARTER_SPECIMENS: BioDexEntry[] = [
  {
    id: "panthera-tigris",
    dexNumber: 1,
    commonName: "Bengal Tiger",
    scientificName: "Panthera tigris",
    category: "Apex Feline",
    kingdom: "Fauna",
    taxonomy: {
      family: "Felidae",
      order: "Carnivora",
    },
    tags: ["Mammal", "Carnivorous", "Endangered"],
    threats: ["Habitat Loss", "Poaching", "Prey Depletion"],
    measurements: {
      heightOrLength: "2.7 - 3.1 m",
      weightOrSpread: "180 - 260 kg",
      lifespan: "10 - 15 yrs",
    },
    conservationStatus: {
      code: "EN",
      label: "Endangered",
    },
    stats: {
      size: 86,
      speed: 78,
      defense: 72,
      danger: 90,
      lifespan: 42,
      rarity: 88,
    },
    fieldNotes: [
      {
        label: "Overview",
        text: "Every Bengal tiger wears a fingerprint-like pattern of over 100 dark stripes etched directly into both fur and skin.",
      },
      {
        label: "Behavior",
        text: "Solitary ambush hunter that stalks quietly at dusk and leaps onto prey from close range with explosive power.",
      },
      {
        label: "Ecology",
        text: "A keystone predator whose territory health signals intact rivers, dense forest corridors, and thriving deer populations.",
      },
    ],
    evolutionOrRelatives: {
      mode: "relatives",
      items: [
        {
          name: "Snow Leopard",
          scientificName: "Panthera uncia",
          stageLabel: "Genus Cousin",
          note: "High-altitude alpine stalker",
        },
        {
          name: "Bengal Tiger",
          scientificName: "Panthera tigris",
          stageLabel: "Current Entry",
          note: "Largest striped big cat",
        },
        {
          name: "Asiatic Lion",
          scientificName: "Panthera leo",
          stageLabel: "Genus Cousin",
          note: "Social savanna pride cat",
        },
      ],
    },
    habitats: [
      {
        region: "Indian Subcontinent",
        biome: "Tropical & Deciduous Forest",
        seasonOrNotes: "Year-round, active dawn & dusk",
      },
      {
        region: "Sundarbans Delta",
        biome: "Coastal Mangroves",
        seasonOrNotes: "Strong swimmers across tidal creeks",
      },
      {
        region: "Terai Arc Plains",
        biome: "Tall Elephant Grasslands",
        seasonOrNotes: "Best observed in dry winter months",
      },
    ],
    translations: [
      { langCode: "en", langName: "English", localName: "Bengal Tiger", categoryLocal: "Apex Feline" },
      { langCode: "hi", langName: "Hindi", localName: "बंगाल बाघ", romanization: "Bengal Bagh", categoryLocal: "सर्वोच्च शिकारी" },
      { langCode: "te", langName: "Telugu", localName: "రాయల్ బెంగాల్ పులి", romanization: "Royal Bengal Puli", categoryLocal: "అగ్రశ్రేణి పులి" },
      { langCode: "es", langName: "Spanish", localName: "Tigre de Bengala", categoryLocal: "Felino Ápice" },
      { langCode: "ja", langName: "Japanese", localName: "ベンガルトラ", romanization: "Bengaru Tora", categoryLocal: "頂点ネコ科" },
      { langCode: "fr", langName: "French", localName: "Tigre du Bengale", categoryLocal: "Félin Apex" },
    ],
    nameOrigin: [
      { part: "Panthera", originLanguage: "Ancient Greek", meaning: "hunter of all beasts" },
      { part: "tigris", originLanguage: "Old Persian / Latin", meaning: "arrow, describing its swift leap" },
    ],
    images: {
      referenceUrl: "/specimens/panthera-tigris.svg",
      attribution: "BioDex Field Plate #0001",
    },
    confidence: 0.99,
    safetyWarning:
      "Educational tool only — never approach, feed, or handle wild predators based on app ID.",
    discoveredAt: "2026-01-10T08:00:00.000Z",
    isStarterMock: true,
  },
  {
    id: "nepenthes-alata",
    dexNumber: 2,
    commonName: "Tropical Pitcher Plant",
    scientificName: "Nepenthes alata",
    category: "Pitcher Plant",
    kingdom: "Flora",
    taxonomy: {
      family: "Nepenthaceae",
      order: "Caryophyllales",
    },
    tags: ["Flora", "Carnivorous", "Endemic"],
    threats: ["Deforestation", "Illegal Collecting", "Climate Drying"],
    measurements: {
      heightOrLength: "Up to 4 m vine",
      weightOrSpread: "12 - 20 cm cup",
      lifespan: "10 - 20 yrs",
    },
    conservationStatus: {
      code: "LC",
      label: "Least Concern",
    },
    stats: {
      size: 32,
      speed: 24,
      defense: 58,
      danger: 12,
      lifespan: 48,
      rarity: 64,
    },
    fieldNotes: [
      {
        label: "Overview",
        text: "Modified leaf tips form hanging pitfall traps with slippery rims that lure insects using sweet nectar.",
      },
      {
        label: "Digestion",
        text: "Its acidic fluid contains enzymes that dissolve trapped ants and flies to replace poor mountain soil nutrients.",
      },
      {
        label: "Ecology",
        text: "Rain-catching lids prevent dilution, turning each pitcher into a tiny habitat for specialized mosquito larvae.",
      },
    ],
    evolutionOrRelatives: {
      mode: "lifecycle",
      items: [
        {
          name: "Winged Seed",
          stageLabel: "Seed",
          note: "Wind-borne into misty moss",
        },
        {
          name: "Rosette Shoot",
          stageLabel: "Juvenile",
          note: "Forms first ground pitchers",
        },
        {
          name: "Climbing Vine",
          stageLabel: "Mature",
          note: "Produces aerial winged traps",
        },
      ],
    },
    habitats: [
      {
        region: "Philippines (Luzon)",
        biome: "Mossy Cloud Forest",
        seasonOrNotes: "Thrives at 800 - 2400 m elevation",
      },
      {
        region: "Tropical Montane",
        biome: "Humid Forest Edges",
        seasonOrNotes: "High mist year-round fuels traps",
      },
    ],
    translations: [
      { langCode: "en", langName: "English", localName: "Winged Pitcher Plant", categoryLocal: "Pitcher Plant" },
      { langCode: "hi", langName: "Hindi", localName: "घटपर्णी पौधा", romanization: "Ghatparni Paudha", categoryLocal: "कीटभक्षी पादप" },
      { langCode: "te", langName: "Telugu", localName: "పిచర్ మొక్క", romanization: "Pichar Mokka", categoryLocal: "కీటకభక్షక మొక్క" },
      { langCode: "es", langName: "Spanish", localName: "Planta Jarro Alada", categoryLocal: "Planta Carnívora" },
      { langCode: "ja", langName: "Japanese", localName: "ウツボカズラ", romanization: "Utsubokazura", categoryLocal: "食虫植物" },
      { langCode: "fr", langName: "French", localName: "Népenthès ailé", categoryLocal: "Plante Urne" },
    ],
    nameOrigin: [
      { part: "Nepenthes", originLanguage: "Ancient Greek", meaning: "banishing sorrow (from Homer)" },
      { part: "alata", originLanguage: "Latin", meaning: "winged, referring to pitcher ridges" },
    ],
    images: {
      referenceUrl: "/specimens/nepenthes-alata.svg",
      attribution: "BioDex Field Plate #0002",
    },
    confidence: 0.97,
    discoveredAt: "2026-01-11T09:30:00.000Z",
    isStarterMock: true,
  },
  {
    id: "danaus-plexippus",
    dexNumber: 3,
    commonName: "Monarch Butterfly",
    scientificName: "Danaus plexippus",
    category: "Migrator Bug",
    kingdom: "Fauna",
    taxonomy: {
      family: "Nymphalidae",
      order: "Lepidoptera",
    },
    tags: ["Insect", "Pollinator", "Toxic"],
    threats: ["Milkweed Loss", "Pesticides", "Extreme Storms"],
    measurements: {
      heightOrLength: "9 - 10 cm span",
      weightOrSpread: "0.27 - 0.75 g",
      lifespan: "2 - 9 months",
    },
    conservationStatus: {
      code: "VU",
      label: "Vulnerable",
    },
    stats: {
      size: 14,
      speed: 62,
      defense: 66,
      danger: 22,
      lifespan: 22,
      rarity: 58,
    },
    fieldNotes: [
      {
        label: "Overview",
        text: "Bright burnt-orange wings laced with charcoal veins advertise bitter toxins absorbed from milkweed leaves.",
      },
      {
        label: "Behavior",
        text: "The autumn super-generation navigates up to 4,500 km to overwinter in high-altitude Mexican fir forests.",
      },
      {
        label: "Defense",
        text: "Birds that swallow a monarch once quickly learn to spit it out and avoid orange-and-black patterns forever.",
      },
    ],
    evolutionOrRelatives: {
      mode: "lifecycle",
      items: [
        {
          name: "Caterpillar",
          stageLabel: "Larva",
          note: "Striped milkweed leaf muncher",
        },
        {
          name: "Jade Chrysalis",
          stageLabel: "Pupa",
          note: "Gold-rimmed metamorphosis pod",
        },
        {
          name: "Adult Monarch",
          stageLabel: "Adult",
          note: "Long-distance glider & pollinator",
        },
      ],
    },
    habitats: [
      {
        region: "North America",
        biome: "Wildflower Meadows",
        seasonOrNotes: "Summer breeding near milkweed",
      },
      {
        region: "Central Mexico",
        biome: "Oyamel Fir Forest",
        seasonOrNotes: "Overwinters Nov - Mar in clusters",
      },
      {
        region: "Pacific Coast",
        biome: "Coastal Groves",
        seasonOrNotes: "Western migration roost sites",
      },
    ],
    translations: [
      { langCode: "en", langName: "English", localName: "Monarch Butterfly", categoryLocal: "Migrator Bug" },
      { langCode: "hi", langName: "Hindi", localName: "मोनार्क तितली", romanization: "Monark Titli", categoryLocal: "प्रवासी तितली" },
      { langCode: "te", langName: "Telugu", localName: "మొనార్క్ సీతాకోకచిలుక", romanization: "Monark Seethakokachiluka", categoryLocal: "వలస సీతాకోక" },
      { langCode: "es", langName: "Spanish", localName: "Mariposa Monarca", categoryLocal: "Insecto Viajero" },
      { langCode: "ja", langName: "Japanese", localName: "オオカバマダラ", romanization: "Ōkabamadara", categoryLocal: "渡り蝶" },
      { langCode: "fr", langName: "French", localName: "Papillon Monarque", categoryLocal: "Papillon Migrateur" },
    ],
    nameOrigin: [
      { part: "Danaus", originLanguage: "Ancient Greek", meaning: "mythical king of Argos" },
      { part: "plexippus", originLanguage: "Ancient Greek", meaning: "one who urges horses on" },
    ],
    images: {
      referenceUrl: "/specimens/danaus-plexippus.svg",
      attribution: "BioDex Field Plate #0003",
    },
    confidence: 0.99,
    discoveredAt: "2026-01-12T10:15:00.000Z",
    isStarterMock: true,
  },
  {
    id: "ficus-benghalensis",
    dexNumber: 4,
    commonName: "Indian Banyan",
    scientificName: "Ficus benghalensis",
    category: "Canopy Titan",
    kingdom: "Flora",
    taxonomy: {
      family: "Moraceae",
      order: "Rosales",
    },
    tags: ["Tree", "Sacred", "Canopy"],
    threats: ["Urban Clearing", "Road Widening", "Root Compaction"],
    measurements: {
      heightOrLength: "20 - 30 m tall",
      weightOrSpread: "Up to 200 m wide",
      lifespan: "200 - 500+ yrs",
    },
    conservationStatus: {
      code: "LC",
      label: "Least Concern",
    },
    stats: {
      size: 98,
      speed: 30,
      defense: 88,
      danger: 5,
      lifespan: 96,
      rarity: 28,
    },
    fieldNotes: [
      {
        label: "Overview",
        text: "Sends rope-like aerial roots down from spreading branches that thicken into woody trunks, forming a living forest.",
      },
      {
        label: "Ecology",
        text: "Tiny fig wasps pollinate its enclosed flowers, while fruit-eating bats and hornbills disperse its sticky seeds.",
      },
      {
        label: "Culture",
        text: "India's national tree, prized for centuries as a cool village shelter during scorching summer afternoons.",
      },
    ],
    evolutionOrRelatives: {
      mode: "relatives",
      items: [
        {
          name: "Sacred Fig (Peepal)",
          scientificName: "Ficus religiosa",
          stageLabel: "Genus Cousin",
          note: "Heart-shaped quivering leaves",
        },
        {
          name: "Indian Banyan",
          scientificName: "Ficus benghalensis",
          stageLabel: "Current Entry",
          note: "Prop-rooted living canopy",
        },
        {
          name: "Cluster Fig",
          scientificName: "Ficus racemosa",
          stageLabel: "Genus Cousin",
          note: "Bears figs straight on trunk",
        },
      ],
    },
    habitats: [
      {
        region: "Indian Subcontinent",
        biome: "Tropical Plains & Villages",
        seasonOrNotes: "Evergreen shade all year",
      },
      {
        region: "Western Ghats & Foothills",
        biome: "Dry Deciduous Forest",
        seasonOrNotes: "Often starts as an epiphyte",
      },
    ],
    translations: [
      { langCode: "en", langName: "English", localName: "Indian Banyan", categoryLocal: "Canopy Titan" },
      { langCode: "hi", langName: "Hindi", localName: "बरगद का पेड़", romanization: "Bargad ka Ped", categoryLocal: "विशाल छत्रवृक्ष" },
      { langCode: "te", langName: "Telugu", localName: "మర్రి చెట్టు", romanization: "Marri Chettu", categoryLocal: "వట వృక్షం" },
      { langCode: "es", langName: "Spanish", localName: "Baniano Indio", categoryLocal: "Árbol Dosel" },
      { langCode: "ja", langName: "Japanese", localName: "ベンガルボダイジュ", romanization: "Bengaru Bodaiju", categoryLocal: "巨木ガジュマル" },
      { langCode: "fr", langName: "French", localName: "Banian des Indes", categoryLocal: "Géant de Canopée" },
    ],
    nameOrigin: [
      { part: "Ficus", originLanguage: "Latin", meaning: "fig tree" },
      { part: "benghalensis", originLanguage: "Neo-Latin", meaning: "native to the Bengal region" },
    ],
    images: {
      referenceUrl: "/specimens/ficus-benghalensis.svg",
      attribution: "BioDex Field Plate #0004",
    },
    confidence: 0.99,
    discoveredAt: "2026-01-13T11:45:00.000Z",
    isStarterMock: true,
  },
  {
    id: "naja-naja",
    dexNumber: 5,
    commonName: "Indian Cobra",
    scientificName: "Naja naja",
    category: "Spectacled Serpent",
    kingdom: "Fauna",
    taxonomy: {
      family: "Elapidae",
      order: "Squamata",
    },
    tags: ["Reptile", "Venomous", "Predator"],
    threats: ["Road Mortality", "Human Conflict", "Habitat Loss"],
    measurements: {
      heightOrLength: "1.0 - 1.5 m",
      weightOrSpread: "1.2 - 2.4 kg",
      lifespan: "15 - 24 yrs",
    },
    conservationStatus: {
      code: "LC",
      label: "Least Concern",
    },
    stats: {
      size: 46,
      speed: 58,
      defense: 64,
      danger: 94,
      lifespan: 54,
      rarity: 36,
    },
    fieldNotes: [
      {
        label: "Overview",
        text: "Spreads flexible neck ribs into a wide hood displaying bold spectacle rings to warn off predators before striking.",
      },
      {
        label: "Behavior",
        text: "Prefers escape over confrontation; most bites occur when accidentally stepped on near dusk in farmland.",
      },
      {
        label: "Ecology",
        text: "A natural rodent controller around rice paddies and barns, hunting rats, frogs, and smaller snakes.",
      },
    ],
    evolutionOrRelatives: {
      mode: "relatives",
      items: [
        {
          name: "Monocled Cobra",
          scientificName: "Naja kaouthia",
          stageLabel: "Genus Cousin",
          note: "Single eye-ring on hood",
        },
        {
          name: "Indian Cobra",
          scientificName: "Naja naja",
          stageLabel: "Current Entry",
          note: "Classic twin-spectacle hood",
        },
        {
          name: "Caspian Cobra",
          scientificName: "Naja oxiana",
          stageLabel: "Genus Cousin",
          note: "Arid foothill elapid cousin",
        },
      ],
    },
    habitats: [
      {
        region: "Indian Subcontinent",
        biome: "Farmland & Scrub Forest",
        seasonOrNotes: "Most active during monsoon nights",
      },
      {
        region: "Sri Lanka & Lowlands",
        biome: "Rice Paddies & Termite Mounds",
        seasonOrNotes: "Shelters in abandoned burrows",
      },
    ],
    translations: [
      { langCode: "en", langName: "English", localName: "Indian Cobra", categoryLocal: "Spectacled Serpent" },
      { langCode: "hi", langName: "Hindi", localName: "भारतीय नाग", romanization: "Bharatiya Naag", categoryLocal: "विषधर सर्प" },
      { langCode: "te", langName: "Telugu", localName: "త్రాచు పాము", romanization: "Thrachu Paamu", categoryLocal: "విష సర్పం" },
      { langCode: "es", langName: "Spanish", localName: "Cobra de Anteojos", categoryLocal: "Serpiente Con Gafas" },
      { langCode: "ja", langName: "Japanese", localName: "インドコブラ", romanization: "Indo Kobura", categoryLocal: "眼鏡コブラ" },
      { langCode: "fr", langName: "French", localName: "Cobra à Lunettes", categoryLocal: "Serpent à Capuchon" },
    ],
    nameOrigin: [
      { part: "Naja", originLanguage: "Sanskrit (Nāga)", meaning: "serpent or cobra" },
      { part: "naja", originLanguage: "Sanskrit (repeated)", meaning: "tautonym emphasizing the classic cobra" },
    ],
    images: {
      referenceUrl: "/specimens/naja-naja.svg",
      attribution: "BioDex Field Plate #0005",
    },
    confidence: 0.98,
    safetyWarning:
      "HIGH DANGER — Neurotoxic venom. Educational tool only: keep a safe distance and never attempt to catch or handle wild snakes.",
    discoveredAt: "2026-01-14T18:20:00.000Z",
    isStarterMock: true,
  },
];

export function getStarterById(id: string): BioDexEntry | undefined {
  return STARTER_SPECIMENS.find((s) => s.id === id);
}
