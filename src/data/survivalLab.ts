export type BiomeId = "desert" | "rainforest" | "mangrove" | "tundra";

export type SurvivalStageId =
  | "worlds"
  | "explorer"
  | "adaptation-lab"
  | "builder"
  | "disasters"
  | "island"
  | "journal";

export interface SurvivalStageMeta {
  id: SurvivalStageId;
  index: string;
  shortLabel: string;
  label: string;
  mission: string;
  defaultNote: string;
  hint: string;
  topicId: string;
}

export const SURVIVAL_STAGES: SurvivalStageMeta[] = [
  {
    id: "worlds",
    index: "01",
    shortLabel: "4 Worlds",
    label: "Four Worlds Intro",
    mission: "Watch the falling seed transform across four extremes, then choose a world portal to enter.",
    defaultNote:
      "Adapt. Survive. Thrive! Click any biome portal to step inside desert heat, rainforest shade, mangrove tides, or arctic cold.",
    hint: "Try exploring at least one discovery in each of the four worlds to fill your Botanical Field Journal.",
    topicId: "extreme-adaptations",
  },
  {
    id: "explorer",
    index: "02",
    shortLabel: "Explore",
    label: "Environment Explorer",
    mission: "Inspect clickable adaptations inside each biome and beat its mini-game.",
    defaultNote:
      "Every biome imposes a different stress. Tap the glowing botanical structures in the scene to learn why they evolved!",
    hint: "Switch between Desert, Rainforest, Mangrove Coast, and Arctic Tundra tabs to unlock all 4 biome badges.",
    topicId: "deserts",
  },
  {
    id: "adaptation-lab",
    index: "03",
    shortLabel: "Adapt Lab",
    label: "Why Does It Survive?",
    mission: "Toggle Adaptation View and inspect how roots, stems, leaves, and coatings solve specific stresses.",
    defaultNote:
      "Flip between Normal View and Adaptation View to highlight the exact survival machinery hidden inside each plant!",
    hint: "Click every labeled structure on Cactus, Mangrove, Epiphyte, or Cushion Plant to trace its trade-offs.",
    topicId: "extreme-adaptations",
  },
  {
    id: "builder",
    index: "04",
    shortLabel: "Build Plant",
    label: "Design a Survivor",
    mission: "Combine roots, leaves, stems, and surface coatings, then test your plant in any biome.",
    defaultNote:
      "There's no single 'perfect' plant—every adaptation comes with a biological trade-off! Mix traits and see how they perform.",
    hint: "Save your favorite hypothetical design and test the exact same plant in a completely opposite biome!",
    topicId: "root-systems",
  },
  {
    id: "disasters",
    index: "05",
    shortLabel: "World Changes",
    label: "Environmental Disasters",
    mission: "Diagnose 5 sudden environmental shifts and identify which plant strategies cope best.",
    defaultNote:
      "When climate or habitat shifts suddenly, not every species responds the same way. Watch the ecosystem react closely!",
    hint: "Read how water, heat, salinity, canopy light, or cold reshapes which plant traits become most valuable.",
    topicId: "ecological-succession",
  },
  {
    id: "island",
    index: "06",
    shortLabel: "Unknown Island",
    label: "The Unknown Island",
    mission: "Survey a fictional composite island, identify its challenges, and assemble a surviving strategy.",
    defaultNote:
      "This fictional island blends real challenges from the four worlds—survey its clues carefully before building your plant!",
    hint: "Match your root, leaf, stem, and surface choices to all three environmental conditions shown on the island.",
    topicId: "extreme-adaptations",
  },
  {
    id: "journal",
    index: "07",
    shortLabel: "Field Journal",
    label: "Botanical Field Journal",
    mission: "Review your collected species profiles, unlocked badges, and session research notes.",
    defaultNote:
      "Every discovery you make stays pressed right inside this illustrated notebook for the duration of your session!",
    hint: "Click any species card or badge to revisit its verified Kew POWO / GBIF botanical notes and Atlas link.",
    topicId: "species-welwitschia-mirabilis",
  },
];

export interface BiomeDiscovery {
  id: string;
  label: string;
  x: number;
  y: number;
  adaptation: string;
  whyItHelps: string;
  mycoLine: string;
  topicId: string;
  speciesId?: string;
}

export interface BiomeMeta {
  id: BiomeId;
  name: string;
  subtitle: string;
  difficulty: "Intro" | "Moderate" | "Challenging";
  preview: string;
  accent: string;
  topicId: string;
  discoveries: BiomeDiscovery[];
  miniGameTitle: string;
  miniGamePrompt: string;
}

export const BIOMES: BiomeMeta[] = [
  {
    id: "desert",
    name: "The Desert",
    subtitle: "Arid Heat & Pulse Rainfall",
    difficulty: "Moderate",
    preview: "Water-storing stems, deep taproots, surface rain nets, and night-breathing CAM metabolism.",
    accent: "#c99b5e",
    topicId: "deserts",
    miniGameTitle: "Survive the Drought",
    miniGamePrompt:
      "You have scarce water reserves under blazing midday sun. Choose the best plant strategy and stomatal timing to keep your desert specimen hydrated.",
    discoveries: [
      {
        id: "desert-cactus",
        label: "Saguaro Cactus",
        x: 24,
        y: 44,
        adaptation: "Pleated water-storing stem",
        whyItHelps: "Accordion-like ribs expand after rare storms to bank water and contract gradually during prolonged drought without tearing.",
        mycoLine: "No broad leaves here—the green stem itself runs photosynthesis while banking rainwater inside!",
        topicId: "extreme-adaptations",
        speciesId: "carnegiea-gigantea",
      },
      {
        id: "desert-succulent",
        label: "Succulent Leaves",
        x: 42,
        y: 66,
        adaptation: "Thick water-storing parenchyma",
        whyItHelps: "Fleshy leaves hold internal moisture reserves buffered by a compact surface-area-to-volume ratio.",
        mycoLine: "Succulents pack living water vaults right into their leaves—still distinct from leafless stem-succulent cacti!",
        topicId: "c3-c4-cam-pathways",
      },
      {
        id: "desert-annual",
        label: "Desert Annual",
        x: 56,
        y: 72,
        adaptation: "Seed dormancy & rapid bloom",
        whyItHelps: "Avoids dry months entirely as tough dormant seeds, then germinates, flowers, and sets seed swiftly after scarce rain.",
        mycoLine: "Smart evasion! Not every desert plant fights drought directly—some simply wait it out as seeds.",
        topicId: "seed-dispersal",
      },
      {
        id: "desert-deep-shrub",
        label: "Deep-Rooted Shrub",
        x: 78,
        y: 60,
        adaptation: "Deep moisture-seeking roots",
        whyItHelps: "Reaches far deeper soil moisture and groundwater pockets long after upper sands bake dry.",
        mycoLine: "Deep taproots spend lots of energy growing downward—paying off when upper sand turns bone-dry!",
        topicId: "root-systems",
        speciesId: "welwitschia-mirabilis",
      },
      {
        id: "desert-surface-roots",
        label: "Surface Roots",
        x: 26,
        y: 84,
        adaptation: "Wide shallow rain mat",
        whyItHelps: "Spreads radially just centimeters below the surface to intercept fleeting rain showers before they evaporate.",
        mycoLine: "Digging revealed the secret: many cacti spread shallow roots far wider than their height!",
        topicId: "roots",
      },
      {
        id: "desert-wax",
        label: "Waxy Cuticle",
        x: 34,
        y: 35,
        adaptation: "Thick hydrophobic coating",
        whyItHelps: "A dense waxy epidermis dramatically cuts uncontrolled surface evaporation under harsh desert sun.",
        mycoLine: "Like a polished botanical raincoat sealing water safely inside the tissues.",
        topicId: "leaves",
      },
      {
        id: "desert-spines",
        label: "Spines",
        x: 18,
        y: 54,
        adaptation: "Modified protective leaves",
        whyItHelps: "Deter thirsty herbivores, cast micro-shade across the stem, and reduce dry wind velocity right against the epidermis.",
        mycoLine: "Spines do triple duty: herbivore defense, tiny shade umbrellas, and windbreaks!",
        topicId: "extreme-adaptations",
      },
    ],
  },
  {
    id: "rainforest",
    name: "The Rainforest",
    subtitle: "Vertical Competition for Light",
    difficulty: "Intro",
    preview: "Towering canopies, buttress roots, climbing lianas, epiphytes, and rain-shedding drip tips.",
    accent: "#5d9e69",
    topicId: "forests",
    miniGameTitle: "Reach the Sunlight",
    miniGamePrompt:
      "Your young plant starts on the dimly lit rainforest floor where minimal photons arrive. Pick an ecological strategy to survive or reach brighter canopy light.",
    discoveries: [
      {
        id: "rf-epiphyte",
        label: "Epiphyte",
        x: 36,
        y: 30,
        adaptation: "Non-parasitic perched growth",
        whyItHelps: "Rests high on tree branches to reach sunlight without investing energy in a massive wooden trunk.",
        mycoLine: "Epiphytes don't steal sap—they just borrow the branch as a sunny balcony!",
        topicId: "forests",
      },
      {
        id: "rf-liana",
        label: "Liana Vine",
        x: 56,
        y: 44,
        adaptation: "Climbing woody stem",
        whyItHelps: "Roots in soil yet scales host trunks upward toward bright crown light with minimal structural mass.",
        mycoLine: "Why build a thick trunk when you can spiral up a neighbor's scaffolding?",
        topicId: "stems",
        speciesId: "monstera-deliciosa",
      },
      {
        id: "rf-buttress",
        label: "Buttress Roots",
        x: 22,
        y: 74,
        adaptation: "Flared surface anchorage",
        whyItHelps: "Stabilizes enormous canopy trees rooted in shallow, nutrient-lean tropical soils.",
        mycoLine: "Most tropical nutrients cycle near the surface—so giant trees brace themselves sideways instead of straight down!",
        topicId: "root-systems",
        speciesId: "ceiba-pentandra",
      },
      {
        id: "rf-driptip",
        label: "Drip-Tip Leaf",
        x: 72,
        y: 52,
        adaptation: "Elongated shedding tip",
        whyItHelps: "Channels heavy rainfall rapidly off leaf blades so algae, fungi, and water films don't block light or weigh branches down.",
        mycoLine: "Fast drainage keeps the leaf surface clean, dry, and ready for sunlight between downpours!",
        topicId: "leaves",
      },
      {
        id: "rf-climber",
        label: "Climbing Plant",
        x: 48,
        y: 62,
        adaptation: "Directional thigmotropic tendrils",
        whyItHelps: "Senses touch against bark or stems to attach and redirect growth toward light gaps.",
        mycoLine: "Touch-guided climbing saves carbon while aiming young shoots toward canopy flecks.",
        topicId: "plant-hormones",
      },
      {
        id: "rf-shade",
        label: "Shade-Tolerant Herb",
        x: 62,
        y: 78,
        adaptation: "Broad thin understory leaves",
        whyItHelps: "Maximizes photon harvest per gram of leaf tissue beneath dense overhead foliage without racing upward.",
        mycoLine: "Not every forest plant wants the roof—many thrive calmly in cool dappled shade!",
        topicId: "chloroplasts-chlorophyll",
      },
      {
        id: "rf-canopy",
        label: "Canopy Tree",
        x: 76,
        y: 22,
        adaptation: "Tall emergent woody crown",
        whyItHelps: "Captures full direct tropical sun while sustaining entire vertical layers of epiphytes and fauna.",
        mycoLine: "One emergent crown can host dozens of distinct plant micro-habitats above the forest floor.",
        topicId: "forests",
        speciesId: "ceiba-pentandra",
      },
    ],
  },
  {
    id: "mangrove",
    name: "Mangrove Coast",
    subtitle: "Salt, Tides & Anoxic Mud",
    difficulty: "Challenging",
    preview: "Arching prop roots, snorkel pneumatophores, salt management, and floating viviparous propagules.",
    accent: "#4f8d8c",
    topicId: "mangrove-ecosystems",
    miniGameTitle: "Build a Mangrove Forest",
    miniGamePrompt:
      "Establish a resilient coastline by placing red and black mangrove species into the tidal zone that best fits their specialized root adaptations.",
    discoveries: [
      {
        id: "mg-prop",
        label: "Prop Roots",
        x: 24,
        y: 62,
        adaptation: "Arching above-ground stilt roots",
        whyItHelps: "Anchors Rhizophora mangle securely in soft tidal mud, absorbs oxygen through lenticels above water, and slows storm waves.",
        mycoLine: "Those arched stilts brace against crashing tides while letting oxygen reach submerged tissues!",
        topicId: "mangrove-ecosystems",
        speciesId: "rhizophora-mangle",
      },
      {
        id: "mg-pneu",
        label: "Pneumatophores",
        x: 56,
        y: 68,
        adaptation: "Vertical aerial snorkel roots",
        whyItHelps: "Avicennia germinans sends hundreds of pencil-like roots upward out of oxygen-poor mud to breathe during low tide.",
        mycoLine: "Look at those tiny snorkels! Different mangrove species evolved completely different root silhouettes.",
        topicId: "cellular-respiration",
        speciesId: "avicennia-germinans",
      },
      {
        id: "mg-exclusion",
        label: "Salt Exclusion",
        x: 32,
        y: 76,
        adaptation: "Selective root ultrafiltration",
        whyItHelps: "Red mangroves block a large fraction of dissolved sea salts right at root membranes while drawing in fresher water.",
        mycoLine: "Keeping salt out at the doorway protects delicate cellular enzymes inside the leaves.",
        topicId: "roots",
      },
      {
        id: "mg-secretion",
        label: "Salt Secretion",
        x: 68,
        y: 34,
        adaptation: "Specialized foliar salt glands",
        whyItHelps: "Black mangroves actively excrete excess salt through leaf pores—leaving fine shimmering crystals that wash off in rain.",
        mycoLine: "Notice the pale sparkle on those leaves—that's excess seawater salt pushed cleanly outside!",
        topicId: "mangrove-ecosystems",
      },
      {
        id: "mg-propagule",
        label: "Viviparous Propagule",
        x: 44,
        y: 44,
        adaptation: "Pre-germinated floating seedling",
        whyItHelps: "Germinates while still attached to the parent tree, then floats upright on tides until grounding in sheltered mud.",
        mycoLine: "Ready to sprout the instant it touches muddy coastline—skipping the vulnerable seed stage in shifting water!",
        topicId: "seed-dispersal",
      },
      {
        id: "mg-mud",
        label: "Mudflat Sediment",
        x: 78,
        y: 82,
        adaptation: "Low-oxygen organic blue-carbon soil",
        whyItHelps: "Slows bacterial decomposition beneath dense roots, trapping sediment and locking away long-term coastal carbon.",
        mycoLine: "Saturated mud starves ordinary roots of air, which makes mangrove engineering so remarkable.",
        topicId: "wetlands",
      },
      {
        id: "mg-leaves",
        label: "Waxy Mangrove Leaf",
        x: 22,
        y: 28,
        adaptation: "Thick water-conserving blade",
        whyItHelps: "Even surrounded by seawater, osmotic stress makes fresh water scarce—thick waxy leaves reduce transpiration loss.",
        mycoLine: "Water, water everywhere—yet high salinity forces mangrove leaves to behave a bit like desert leaves!",
        topicId: "transpiration",
      },
    ],
  },
  {
    id: "tundra",
    name: "Arctic Tundra",
    subtitle: "Permafrost & Fleeting Summers",
    difficulty: "Challenging",
    preview: "Low wind-hugging cushions, permafrost-shallow roots, lichens, and rapid summer flowering.",
    accent: "#7ea6b5",
    topicId: "arctic-tundra",
    miniGameTitle: "Beat the Short Summer",
    miniGamePrompt:
      "You have one brief snow-free summer window. Time growth, flowering, and seed set before freezing winter returns!",
    discoveries: [
      {
        id: "td-cushion",
        label: "Cushion Plant",
        x: 34,
        y: 72,
        adaptation: "Compact hemispherical mat",
        whyItHelps: "Hugs ground stones out of biting winds and traps a thin pocket of solar-warmed air inside its leafy dome.",
        mycoLine: "Inside a Silene cushion on a sunny arctic day, the air can feel noticeably warmer than the wind just above it!",
        topicId: "arctic-tundra",
        speciesId: "silene-acaulis",
      },
      {
        id: "td-shrub",
        label: "Dwarf Willow",
        x: 56,
        y: 70,
        adaptation: "Prostrate creeping woody stem",
        whyItHelps: "Spreads horizontally instead of upward, surviving under insulating winter snowpack away from abrasive ice crystals.",
        mycoLine: "A real woody willow tree—just hugging the ground only centimeters tall!",
        topicId: "arctic-tundra",
        speciesId: "salix-arctica",
      },
      {
        id: "td-moss",
        label: "Tundra Moss",
        x: 22,
        y: 78,
        adaptation: "Non-vascular insulating mat",
        whyItHelps: "Survives repeated freezing and cushions thin thawed soil against drying wind and erosion.",
        mycoLine: "Mosses need zero deep roots and form insulating carpets over chilled stone and humus.",
        topicId: "mosses-bryophytes",
      },
      {
        id: "td-lichen",
        label: "Rock Lichen",
        x: 78,
        y: 66,
        adaptation: "Fungal–algal symbiosis",
        whyItHelps: "Endures bare rock, desiccation, and deep cold—slowly weathering minerals to initiate primary succession.",
        mycoLine: "Hey, those are my cousins! Lichens pair fungi directly with photosynthetic algae or cyanobacteria.",
        topicId: "ecological-succession",
      },
      {
        id: "td-roots",
        label: "Shallow Roots",
        x: 42,
        y: 86,
        adaptation: "Horizontal mat above permafrost",
        whyItHelps: "Expands laterally inside the shallow active layer that thaws briefly each summer above frozen ground.",
        mycoLine: "Frozen permafrost sits just below—so deep taproots simply can't push through here.",
        topicId: "roots",
      },
      {
        id: "td-season",
        label: "Pre-Formed Buds",
        x: 64,
        y: 54,
        adaptation: "Multi-season bud preparation",
        whyItHelps: "Allows tundra perennials to burst into bloom immediately after snowmelt during a short frost-free window.",
        mycoLine: "Preparing next year's flower buds early saves precious summer weeks!",
        topicId: "arctic-tundra",
      },
      {
        id: "td-flower",
        label: "Seasonal Flowering",
        x: 48,
        y: 64,
        adaptation: "Rapid summer reproduction",
        whyItHelps: "Takes advantage of 24-hour polar daylight to attract brief pollinator visits and mature seeds before autumn frost.",
        mycoLine: "Midnight sun helps tiny flowers compress an entire growing season into a few bright weeks.",
        topicId: "pollination",
      },
    ],
  },
];

export interface AdaptationSpecies {
  id: string;
  commonName: string;
  scientificName: string;
  family: string;
  biome: BiomeId;
  nativeRange: string;
  habitat: string;
  adaptations: string[];
  interestingFact: string;
  topicId: string;
  verifiedSource: string;
}

export const SURVIVAL_SPECIES: AdaptationSpecies[] = [
  {
    id: "carnegiea-gigantea",
    commonName: "Saguaro Cactus",
    scientificName: "Carnegiea gigantea",
    family: "Cactaceae",
    biome: "desert",
    nativeRange: "Southwestern USA (Arizona, California) & northwestern Mexico (Sonora)",
    habitat: "Arid Sonoran rocky slopes & bajadas",
    adaptations: ["Pleated water-storing stem", "Photosynthetic stem", "Defensive spines", "Wide shallow rain roots"],
    interestingFact: "Its ribbed green stem expands after pulse desert rainstorms and uses CAM gas exchange to conserve water.",
    topicId: "deserts",
    verifiedSource: "Kew POWO / GBIF",
  },
  {
    id: "welwitschia-mirabilis",
    commonName: "Welwitschia",
    scientificName: "Welwitschia mirabilis",
    family: "Welwitschiaceae",
    biome: "desert",
    nativeRange: "Namib Desert (Namibia & southwestern Angola)",
    habitat: "Coastal fog-swept gravel plains",
    adaptations: ["Two continuously growing strap leaves", "Fog-capturing stomata", "Deep woody taproot"],
    interestingFact: "Large individuals persist past 1,000 years while producing just two permanent weather-split leaves.",
    topicId: "species-welwitschia-mirabilis",
    verifiedSource: "Kew POWO / Kew Science",
  },
  {
    id: "monstera-deliciosa",
    commonName: "Swiss-Cheese Plant",
    scientificName: "Monstera deliciosa",
    family: "Araceae",
    biome: "rainforest",
    nativeRange: "Southern Mexico to Panama",
    habitat: "Humid tropical rainforest lower trunks & understory",
    adaptations: ["Hemiepiphytic climbing habit", "Aerial grasping roots", "Fenestrated broad leaves"],
    interestingFact: "Begins life on the shaded floor growing toward dark tree-trunk silhouettes before climbing upward into filtered light.",
    topicId: "forests",
    verifiedSource: "Kew POWO / GBIF",
  },
  {
    id: "ceiba-pentandra",
    commonName: "Kapok Tree",
    scientificName: "Ceiba pentandra",
    family: "Malvaceae",
    biome: "rainforest",
    nativeRange: "Mexico, Central & northern South America, Caribbean & West/Central Africa",
    habitat: "Lowland tropical rainforest emergent layer",
    adaptations: ["Massive flared buttress roots", "Emergent sunlit crown", "Wind-dispersed silky seed floss"],
    interestingFact: "Enormous buttress roots brace the towering trunk across relatively shallow tropical topsoil.",
    topicId: "forests",
    verifiedSource: "Kew POWO / GBIF",
  },
  {
    id: "rhizophora-mangle",
    commonName: "Red Mangrove",
    scientificName: "Rhizophora mangle",
    family: "Rhizophoraceae",
    biome: "mangrove",
    nativeRange: "Tropical & subtropical Americas & western tropical Africa",
    habitat: "Outer seaward intertidal mudflats",
    adaptations: ["Arching prop roots", "Salt exclusion at roots", "Viviparous floating propagules"],
    interestingFact: "Elongated propagules germinate right on the tree before dropping into tidal water to colonize new coastlines.",
    topicId: "mangrove-ecosystems",
    verifiedSource: "Kew POWO / FAO",
  },
  {
    id: "avicennia-germinans",
    commonName: "Black Mangrove",
    scientificName: "Avicennia germinans",
    family: "Acanthaceae",
    biome: "mangrove",
    nativeRange: "Southern USA, Caribbean, Central/South America & West Africa",
    habitat: "Upper intertidal saline basins & mudflats",
    adaptations: ["Vertical snorkel pneumatophores", "Foliar salt-secreting glands", "Waxy water-saving leaves"],
    interestingFact: "Sends hundreds of vertical pneumatophores up through oxygen-poor sediment to capture air at low tide.",
    topicId: "mangrove-ecosystems",
    verifiedSource: "Kew POWO / GBIF",
  },
  {
    id: "silene-acaulis",
    commonName: "Moss Campion",
    scientificName: "Silene acaulis",
    family: "Caryophyllaceae",
    biome: "tundra",
    nativeRange: "Circumpolar arctic & alpine Northern Hemisphere",
    habitat: "Exposed rocky tundra & high mountain slopes",
    adaptations: ["Compact dome cushion form", "Microclimate heat trapping", "Deep anchoring taproot in scree"],
    interestingFact: "Slow-growing cushion domes shelter tiny pink blooms from icy wind and can persist for decades or more.",
    topicId: "arctic-tundra",
    verifiedSource: "Kew POWO / GBIF",
  },
  {
    id: "salix-arctica",
    commonName: "Arctic Willow",
    scientificName: "Salix arctica",
    family: "Salicaceae",
    biome: "tundra",
    nativeRange: "High-latitude arctic & alpine North America, Europe & Asia",
    habitat: "Permafrost tundra flats & windswept ridges",
    adaptations: ["Prostrate low-growing stems", "Fuzzy catkins retaining warmth", "Shallow lateral roots"],
    interestingFact: "Belongs to the same genus as tall riverside willows yet grows flat along the tundra surface beneath winter snow.",
    topicId: "arctic-tundra",
    verifiedSource: "Kew POWO / GBIF",
  },
];

export type PlantTraitSlot = "root" | "leaf" | "stem" | "surface";

export interface PlantTraitOption {
  id: string;
  slot: PlantTraitSlot;
  label: string;
  summary: string;
  tradeoff: string;
  scores: Record<BiomeId, number>; // qualitative educational affinity (-2 to +3)
}

export const PLANT_TRAITS: PlantTraitOption[] = [
  // Roots
  {
    id: "root-tap",
    slot: "root",
    label: "Deep Taproot",
    summary: "Reaches deep moisture reserves and anchors upright stems.",
    tradeoff: "Requires heavy carbon investment and cannot penetrate frozen permafrost.",
    scores: { desert: 3, rainforest: 0, mangrove: -1, tundra: -2 },
  },
  {
    id: "root-shallow",
    slot: "root",
    label: "Shallow Spreading",
    summary: "Captures quick surface rain or thawed topsoil nutrients.",
    tradeoff: "Vulnerable during prolonged deep droughts without water storage.",
    scores: { desert: 2, rainforest: 2, mangrove: 0, tundra: 3 },
  },
  {
    id: "root-prop",
    slot: "root",
    label: "Prop / Stilt Roots",
    summary: "Arching above-ground braces stabilizing soft mud and waves.",
    tradeoff: "Unnecessary structural cost on dry rocky plains.",
    scores: { desert: -1, rainforest: 2, mangrove: 3, tundra: -1 },
  },
  {
    id: "root-pneu",
    slot: "root",
    label: "Pneumatophores",
    summary: "Vertical snorkel roots supplying air in waterlogged mud.",
    tradeoff: "Exposes sensitive root tissue in arid wind or freezing air.",
    scores: { desert: -2, rainforest: 0, mangrove: 3, tundra: -2 },
  },

  // Leaves
  {
    id: "leaf-broad",
    slot: "leaf",
    label: "Broad Thin Leaves",
    summary: "Maximizes light capture inside shaded forest understories.",
    tradeoff: "High evaporative surface area risks rapid drying in sun or wind.",
    scores: { desert: -2, rainforest: 3, mangrove: 0, tundra: -2 },
  },
  {
    id: "leaf-succulent",
    slot: "leaf",
    label: "Thick Succulent Leaves",
    summary: "Stores water inside compact low-surface-area tissue.",
    tradeoff: "Slower light capture per gram and sensitive to freezing ice crystals.",
    scores: { desert: 3, rainforest: -1, mangrove: 1, tundra: -2 },
  },
  {
    id: "leaf-spines",
    slot: "leaf",
    label: "Spines (Reduced)",
    summary: "Cuts water loss sharply while deterring herbivores.",
    tradeoff: "Leaves almost zero surface for leaf-based photosynthesis.",
    scores: { desert: 3, rainforest: -2, mangrove: -1, tundra: -1 },
  },
  {
    id: "leaf-tiny",
    slot: "leaf",
    label: "Compact Cushion Leaves",
    summary: "Low drag and tight packing that traps warmth near soil.",
    tradeoff: "Low total height loses quickly to taller competitors for light.",
    scores: { desert: 1, rainforest: -2, mangrove: 0, tundra: 3 },
  },

  // Stems
  {
    id: "stem-water",
    slot: "stem",
    label: "Water-Storing Stem",
    summary: "Pleated succulent column acting as water tank and solar panel.",
    tradeoff: "Heavy water mass can freeze in subzero air or rot in soaked mud.",
    scores: { desert: 3, rainforest: -1, mangrove: -1, tundra: -2 },
  },
  {
    id: "stem-climb",
    slot: "stem",
    label: "Climbing Liana Stem",
    summary: "Reaches bright light by spiraling along neighboring trunks.",
    tradeoff: "Strictly depends on tall nearby supports being present.",
    scores: { desert: -1, rainforest: 3, mangrove: 0, tundra: -2 },
  },
  {
    id: "stem-woody",
    slot: "stem",
    label: "Woody Support Stem",
    summary: "Durable lignified trunk resisting tidal drag or storm wind.",
    tradeoff: "Slow to build and demands sustained water and nutrients.",
    scores: { desert: 0, rainforest: 3, mangrove: 3, tundra: -1 },
  },
  {
    id: "stem-prostrate",
    slot: "stem",
    label: "Ground-Hugging Stem",
    summary: "Stays sheltered beneath insulating snow or calm boundary air.",
    tradeoff: "Easily shaded out in tall forests.",
    scores: { desert: 1, rainforest: -2, mangrove: -1, tundra: 3 },
  },

  // Surface
  {
    id: "surf-wax",
    slot: "surface",
    label: "Thick Waxy Cuticle",
    summary: "Seals epidermis to minimize uncontrolled evaporation.",
    tradeoff: "Adds minor metabolic cost to synthesize protective waxes.",
    scores: { desert: 3, rainforest: 1, mangrove: 2, tundra: 1 },
  },
  {
    id: "surf-hairy",
    slot: "surface",
    label: "Insulating Hairs",
    summary: "Reflects harsh sun and slows wind right across leaf pores.",
    tradeoff: "Can trap excessive moisture and invite fungi in wet jungles.",
    scores: { desert: 2, rainforest: -2, mangrove: 0, tundra: 3 },
  },
  {
    id: "surf-salt",
    slot: "surface",
    label: "Salt-Handling Glands",
    summary: "Excretes or filters excess coastal salt ions safely.",
    tradeoff: "Wastes energy in freshwater or inland alpine habitats.",
    scores: { desert: -1, rainforest: -1, mangrove: 3, tundra: -1 },
  },
  {
    id: "surf-drip",
    slot: "surface",
    label: "Rain-Shedding Drip Tip",
    summary: "Drains downpours swiftly to stop surface algae and rot.",
    tradeoff: "Little benefit where rainfall is rare or frozen as snow.",
    scores: { desert: -1, rainforest: 3, mangrove: 1, tundra: -1 },
  },
];

export interface DisasterMission {
  id: string;
  code: string;
  title: string;
  biome: BiomeId;
  shift: string;
  prompt: string;
  options: { id: string; label: string; outcome: string; best: boolean }[];
  scienceNote: string;
}

export const DISASTER_MISSIONS: DisasterMission[] = [
  {
    id: "drought",
    code: "A",
    title: "Prolonged Drought",
    biome: "desert",
    shift: "Pulse rainfall halts for months; upper soil dries severely.",
    prompt: "Which combination best copes with multi-month water scarcity?",
    options: [
      {
        id: "broad",
        label: "Keep broad thin leaves open to capture light",
        outcome: "Wide transpiration loss quickly drains internal water reserves, triggering wilt.",
        best: false,
      },
      {
        id: "store-cam",
        label: "Bank water in stems/leaves & open stomata at night (CAM)",
        outcome: "Reduced surface area and cooler night gas exchange sharply curb water loss while conserving reserves.",
        best: true,
      },
    ],
    scienceNote: "Desert species do not respond identically—some evade drought as dormant seeds while others store reserves or tap deeper water.",
  },
  {
    id: "heatwave",
    code: "B",
    title: "Extreme Heatwave",
    biome: "desert",
    shift: "Air temperature spikes sharply, elevating evaporative demand.",
    prompt: "How do waxy coats, pale spines, and stomatal regulation interact?",
    options: [
      {
        id: "narrow-reflect",
        label: "Narrow stomata, reflect excess heat, rely on protective cuticle",
        outcome: "Helps keep tissues cooler and hydrated until temperatures ease, though CO₂ uptake slows temporarily.",
        best: true,
      },
      {
        id: "ignore",
        label: "Ignore water status because sunlight is abundant",
        outcome: "High evaporative demand can outpace xylem supply, leading to tissue scorch or cavitation.",
        best: false,
      },
    ],
    scienceNote: "Plants balance cooling via transpiration against the risk of hydraulic failure during heat stress.",
  },
  {
    id: "salinity",
    code: "C",
    title: "Coastal Salinity Surge",
    biome: "mangrove",
    shift: "Tidal evaporation and storm surge elevate shoreline salt levels.",
    prompt: "Which adaptations help intertidal mangroves cope with higher salinity?",
    options: [
      {
        id: "salt-strategies",
        label: "Root salt exclusion (Rhizophora) or leaf salt secretion (Avicennia)",
        outcome: "Both mechanisms protect internal leaf metabolism from toxic sodium/chloride buildup, though each species handles peak salt differently.",
        best: true,
      },
      {
        id: "fresh-only",
        label: "Broad thin inland leaves without salt handling",
        outcome: "Osmotic stress rapidly pulls water outward and damages salt-sensitive photosynthetic enzymes.",
        best: false,
      },
    ],
    scienceNote: "Not all mangrove species tolerate identical salinity bands—causing natural zonation along coastal estuaries.",
  },
  {
    id: "canopy-gap",
    code: "D",
    title: "Canopy Disturbance",
    biome: "rainforest",
    shift: "A tall emergent tree falls during a storm, flooding the dark floor with sunlight.",
    prompt: "How does the rainforest community respond to this sudden light gap?",
    options: [
      {
        id: "uniform",
        label: "All shade plants die instantly from light",
        outcome: "Some ultra-shade herbs experience stress, yet fast-growing pioneers and waiting saplings rapidly colonize the bright opening!",
        best: false,
      },
      {
        id: "succession",
        label: "Pioneer seedlings & climbers surge upward into the gap",
        outcome: "Increased light drives rapid secondary succession, gradually re-closing the layered canopy over years.",
        best: true,
      },
    ],
    scienceNote: "Natural canopy gaps are essential engines maintaining high rainforest plant diversity.",
  },
  {
    id: "cold-season",
    code: "E",
    title: "Early Cold Snap",
    biome: "tundra",
    shift: "Frost returns early, cutting off unfrozen soil water and daylight.",
    prompt: "Which strategy improves perennial survival until next summer?",
    options: [
      {
        id: "dormant",
        label: "Enter dormancy, hug insulating ground/snowpack, save buds",
        outcome: "Compact prostrate tissues avoid abrasive wind and survive subzero temperatures safely under snow.",
        best: true,
      },
      {
        id: "grow-tall",
        label: "Stretch tall soft stems rapidly into freezing wind",
        outcome: "Exposed thin shoots suffer ice-crystal damage and wind desiccation above the snow boundary.",
        best: false,
      },
    ],
    scienceNote: "Climate warming is altering snowmelt timing and thaw depth across Arctic tundra—affecting species differently.",
  },
];

export const UNKNOWN_ISLAND_CONDITIONS = {
  title: "Aethelgard Fog Atoll (Fictional Composite)",
  disclaimer:
    "Fictional educational scenario blending real environmental stresses from desert, coastal, and alpine worlds — NOT a real ecosystem.",
  challenges: [
    { id: "salt", label: "Salty Coastal Spray", detail: "Periodic ocean spray deposits salts on shallow shoreline sediment." },
    { id: "wind", label: "Relentless Sea Winds", detail: "Tall fragile trunks risk snapping on exposed volcanic cliffs." },
    { id: "dry", label: "Seasonal Dry Spells", detail: "Volcanic gravel drains swiftly between seasonal coastal fogs." },
  ],
  idealTraits: {
    root: ["root-prop", "root-shallow"],
    leaf: ["leaf-succulent", "leaf-tiny"],
    stem: ["stem-prostrate", "stem-water"],
    surface: ["surf-salt", "surf-wax"],
  },
};

export interface SurvivalAchievement {
  id: string;
  title: string;
  requirement: string;
}

export const SURVIVAL_ACHIEVEMENTS: SurvivalAchievement[] = [
  { id: "desert-survivor", title: "Desert Survivor", requirement: "Complete the Survive the Drought challenge." },
  { id: "canopy-explorer", title: "Canopy Explorer", requirement: "Complete the Reach the Sunlight challenge." },
  { id: "mangrove-guardian", title: "Mangrove Guardian", requirement: "Complete the Build a Mangrove Forest challenge." },
  { id: "tundra-discoverer", title: "Tundra Discoverer", requirement: "Complete the Beat the Short Summer challenge." },
  { id: "adaptation-architect", title: "Adaptation Architect", requirement: "Build and test a custom hypothetical plant." },
  { id: "field-researcher", title: "Botanical Field Researcher", requirement: "Complete The Unknown Island final challenge." },
];
