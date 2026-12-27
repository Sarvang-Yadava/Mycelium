export interface SoilComponentItem {
  id: "mineral" | "organic" | "water" | "air";
  label: string;
  typicalRange: string;
  color: string;
  accent: string;
  summary: string;
  plantRole: string;
  detail: string;
  mycoLine: string;
  topicId: string;
}

export const SOIL_COMPONENTS: SoilComponentItem[] = [
  {
    id: "mineral",
    label: "Mineral Particles",
    typicalRange: "40–50% typical loam (varies widely)",
    color: "#8f7d64",
    accent: "#cbb796",
    summary:
      "Sand (2.0–0.05 mm), silt (0.05–0.002 mm), and clay (<0.002 mm) fragments weathered from parent rock.",
    plantRole:
      "Provides physical anchorage, pore-space geometry, and mineral ion surfaces that hold potassium, calcium, and phosphorus.",
    detail:
      "Particle size strongly controls water movement: coarse sands drain quickly with wide pores, whereas microscopic flat clay plates create huge combined surface area holding water and charged nutrients.",
    mycoLine:
      "Think of minerals as the skeleton of soil — coarse sand makes big gaps, tiny clay holds tight films of water.",
    topicId: "soil-horizons",
  },
  {
    id: "organic",
    label: "Organic Matter",
    typicalRange: "1–5% in most mineral soils (higher in peatlands)",
    color: "#2d4a31",
    accent: "#7a9c6e",
    summary:
      "Decomposing plant litter, roots, living microbes, fungal hyphae, and stable dark humus.",
    plantRole:
      "Binds mineral grains into resilient crumbs, feeds decomposer food webs, buffers pH, and acts like a slow-release sponge for moisture and nutrients.",
    detail:
      "Although organic matter often occupies only a small fraction of mineral soil volume, it disproportionately drives soil structure, biological fertility, and drought buffering.",
    mycoLine:
      "Even a few percent of humus changes everything — my fungal threads and decaying leaves build cozy, crumbly soil homes!",
    topicId: "decomposers",
  },
  {
    id: "water",
    label: "Soil Water",
    typicalRange: "15–35% (fluctuates with rain & drainage)",
    color: "#4d7d7d",
    accent: "#9ec4bf",
    summary:
      "Thin films clinging around mineral particles and filling narrow soil pores with dissolved nutrient ions.",
    plantRole:
      "Supplies osmotic hydration to keep cells turgid, drives transpiration lift, and dissolves nitrate and phosphate so roots can absorb them.",
    detail:
      "Not all soil water is plant-available: water held too tightly inside microscopic clay pores resists root pull (permanent wilting point), while water in large pores drains downward by gravity.",
    mycoLine:
      "Water carries dissolved groceries straight to root hairs — too dry and plants wilt, too flooded and roots run short of air.",
    topicId: "xylem-water-transport",
  },
  {
    id: "air",
    label: "Soil Air",
    typicalRange: "15–35% (inverse to pore water)",
    color: "#9db09a",
    accent: "#dce6d4",
    summary:
      "Oxygen- and CO₂-bearing atmosphere occupying interconnected open pore spaces between aggregates.",
    plantRole:
      "Supplies vital oxygen for living root respiration and aerobic microbes, while venting excess carbon dioxide released underground.",
    detail:
      "Compact, heavy machinery or prolonged waterlogging collapses pore continuity — starving roots of oxygen and halting active mineral ion transport.",
    mycoLine:
      "Roots breathe too! Without open air pockets, living cells below ground quickly run out of oxygen.",
    topicId: "cellular-respiration",
  },
];

export interface TextureClassResult {
  name: string;
  drainage: string;
  retention: string;
  aeration: string;
  summary: string;
  mycoLine: string;
}

/**
 * Official USDA NRCS Soil Texture Triangle 12-class classification.
 * Input percentages must sum to 100 (auto-normalized).
 */
export function classifyUsdaTexture(
  sandRaw: number,
  siltRaw: number,
  clayRaw: number
): TextureClassResult {
  const total = sandRaw + siltRaw + clayRaw || 1;
  const sand = (sandRaw / total) * 100;
  const silt = (siltRaw / total) * 100;
  const clay = (clayRaw / total) * 100;

  let name = "Loam";

  if (silt + 1.5 * clay < 15) {
    name = "Sand";
  } else if (silt + 1.5 * clay >= 15 && silt + 2 * clay < 30) {
    name = "Loamy sand";
  } else if (
    (clay >= 7 && clay < 20 && sand > 52 && silt + 2 * clay >= 30) ||
    (clay < 7 && silt < 50 && silt + 2 * clay >= 30)
  ) {
    name = "Sandy loam";
  } else if (clay >= 7 && clay < 27 && silt >= 28 && silt < 50 && sand <= 52) {
    name = "Loam";
  } else if (
    (silt >= 50 && clay >= 12 && clay < 27) ||
    (silt >= 50 && silt < 80 && clay < 12)
  ) {
    name = "Silt loam";
  } else if (silt >= 80 && clay < 12) {
    name = "Silt";
  } else if (clay >= 20 && clay < 35 && silt < 28 && sand > 45) {
    name = "Sandy clay loam";
  } else if (clay >= 27 && clay < 40 && sand > 20 && sand <= 45) {
    name = "Clay loam";
  } else if (clay >= 27 && clay < 40 && sand <= 20) {
    name = "Silty clay loam";
  } else if (clay >= 35 && sand > 45) {
    name = "Sandy clay";
  } else if (clay >= 40 && silt >= 40) {
    name = "Silty clay";
  } else if (clay >= 40 && sand <= 45 && silt < 40) {
    name = "Clay";
  }

  const profiles: Record<string, Omit<TextureClassResult, "name">> = {
    Sand: {
      drainage: "Very rapid",
      retention: "Low",
      aeration: "Very high",
      summary: "Large gritty grains form wide pores; water and soluble nitrate leach quickly.",
      mycoLine: "Sand has relatively large particles, so water moves through sandy soils quite quickly.",
    },
    "Loamy sand": {
      drainage: "Rapid",
      retention: "Low–moderate",
      aeration: "High",
      summary: "Predominantly sand with a slight silt/clay coat offering modest moisture grip.",
      mycoLine: "Mostly gritty grains here, with just enough fine dust to hold a hint of moisture.",
    },
    "Sandy loam": {
      drainage: "Good",
      retention: "Moderate",
      aeration: "High",
      summary: "Warm, easily worked soil favoring deep roots when watered regularly.",
      mycoLine: "A friendly balance for roots — easy to push through while still hanging onto some water.",
    },
    Loam: {
      drainage: "Balanced",
      retention: "High (plant-available)",
      aeration: "Balanced",
      summary: "Balanced sand, silt, and clay creating resilient pores for water, air, and roots.",
      mycoLine: "Classic loam! Great airflow, steady moisture, and plenty of comfy room for roots and hyphae.",
    },
    "Silt loam": {
      drainage: "Moderate",
      retention: "High",
      aeration: "Moderate",
      summary: "Smooth, floury mineral texture holding substantial plant-available water; crust-prone if bare.",
      mycoLine: "Silt feels soft like flour — it stores water well, though bare dry silt can blow away easily!",
    },
    Silt: {
      drainage: "Moderate–slow",
      retention: "High",
      aeration: "Low–moderate",
      summary: "Dominated by fine quartz silt; high erodibility when vegetation cover is removed.",
      mycoLine: "Without living roots anchoring it, fine silt lifts right into the wind or washes downhill.",
    },
    "Sandy clay loam": {
      drainage: "Moderate",
      retention: "Moderate–high",
      aeration: "Moderate",
      summary: "Coarse sand frame reinforced with sticky clay holding nutrients and water.",
      mycoLine: "Sand keeps drainage open while clay lends extra nutrient-holding grip!",
    },
    "Clay loam": {
      drainage: "Slow–moderate",
      retention: "High",
      aeration: "Moderate",
      summary: "Fertile, moisture-retentive soil that compacts if worked wet.",
      mycoLine: "Rich in nutrients and moisture — best left uncompacted so air pores stay open.",
    },
    "Silty clay loam": {
      drainage: "Slow",
      retention: "Very high",
      aeration: "Low–moderate",
      summary: "Sticky when wet and moisture-rich; depends heavily on organic matter for structure.",
      mycoLine: "Dense and moist! Earthworms and fungal threads are vital helpers keeping pores open here.",
    },
    "Sandy clay": {
      drainage: "Slow–moderate",
      retention: "High",
      aeration: "Low–moderate",
      summary: "Dense clay matrix mixed with sand; holds moisture strongly yet drains unevenly.",
      mycoLine: "Both gritty and sticky — plant roots work harder when this mix dries firm.",
    },
    "Silty clay": {
      drainage: "Slow",
      retention: "Very high",
      aeration: "Low",
      summary: "Fine smooth clay/silt mix storing lots of water with narrow pore channels.",
      mycoLine: "Microscopic particles pack snugly here, holding lots of water with fewer big air gaps.",
    },
    Clay: {
      drainage: "Very slow",
      retention: "Very high",
      aeration: "Low (prone to waterlogging)",
      summary: "Tiny flat platelets (<0.002 mm) with vast surface area; retains abundant water and ions.",
      mycoLine: "Clay particles are tiny with huge combined surface area — many clay-rich soils retain substantial water.",
    },
  };

  return { name, ...profiles[name] };
}

export interface SoilOrganismItem {
  id: string;
  name: string;
  group: string;
  scale: string;
  xPct: number;
  yPct: number;
  whatItIs: string;
  soilRole: string;
  plantRelationship: string;
  fact: string;
  mycoLine: string;
  topicId: string;
  relatedTopicIds: string[];
}

export const SOIL_ORGANISMS: SoilOrganismItem[] = [
  {
    id: "earthworms",
    name: "Earthworms",
    group: "Soil Macrofauna",
    scale: "2–25 cm",
    xPct: 20,
    yPct: 38,
    whatItIs: "Segmented burrowing annelids inhabiting moist organic-rich soils.",
    soilRole: "Mix leaf litter into topsoil, aerate compacted horizons with vertical channels, and excrete nutrient-rich casts.",
    plantRelationship: "Burrows improve rainwater infiltration and give emerging roots low-resistance pathways downward.",
    fact: "Earthworms are absent from many acidic bogs, arid deserts, and historically glaciated forests where invasive worms can actually alter native litter layers.",
    mycoLine: "Busy tunnel builders! Their burrows let rainwater and air slip straight down to deep roots.",
    topicId: "soil-biodiversity",
    relatedTopicIds: ["soil-horizons", "decomposers"],
  },
  {
    id: "fungi",
    name: "Saprotrophic Fungi",
    group: "Decomposer Kingdom",
    scale: "Hyphae 2–10 μm",
    xPct: 36,
    yPct: 26,
    whatItIs: "Non-symbiotic filamentous fungi breaking down dead leaves, wood, and root residues.",
    soilRole: "Secrete extracellular enzymes capable of dismantling tough lignin and cellulose back into simpler carbon and mineral forms.",
    plantRelationship: "Recycle locked-up nutrients from dead plant litter back into plant-available ammonium and phosphate.",
    fact: "Without wood-decay fungi, fallen trunks would accumulate for vastly longer periods on forest floors.",
    mycoLine: "Cousins of mine! They're the demolition crew breaking old woody lignin back into rich humus.",
    topicId: "decomposers",
    relatedTopicIds: ["fungal-hyphae", "nutrient-cycling"],
  },
  {
    id: "bacteria",
    name: "Soil Bacteria",
    group: "Microbiome",
    scale: "0.5–5 μm",
    xPct: 54,
    yPct: 42,
    whatItIs: "Vast, diverse single-celled prokaryotes clustering densely inside root-adjacent rhizosphere biofilms.",
    soilRole: "Drive nitrification, nitrogen fixation, organic matter breakdown, and mineral weathering.",
    plantRelationship: "Some fix atmospheric N₂ inside legume root nodules; others compete with or suppress root pathogens.",
    fact: "A single gram of fertile topsoil can host thousands of distinct bacterial taxa responding to root exudate chemistry.",
    mycoLine: "Microscopic chemists! Bacteria transform nitrogen into forms plants can actually drink.",
    topicId: "root-nodules",
    relatedTopicIds: ["soil-biodiversity", "nutrient-cycling"],
  },
  {
    id: "nematodes",
    name: "Nematodes",
    group: "Microfauna",
    scale: "0.2–2 mm",
    xPct: 68,
    yPct: 56,
    whatItIs: "Microscopic unsegmented roundworms swimming through thin water films surrounding soil particles.",
    soilRole: "Most free-living soil nematodes graze on bacteria, fungi, or other microfauna, accelerating nutrient turnover.",
    plantRelationship: "Grazing nematodes excrete excess nitrogen as ammonium directly near roots; a smaller subset are plant parasites.",
    fact: "Nematodes are among the most numerically abundant multicellular animals on Earth.",
    mycoLine: "Tiny roundworms gliding through soil water films — most are peaceful grazers cycling nitrogen!",
    topicId: "soil-biodiversity",
    relatedTopicIds: ["nutrient-cycling", "roots"],
  },
  {
    id: "arthropods",
    name: "Soil Arthropods",
    group: "Mesofauna",
    scale: "0.2–15 mm",
    xPct: 82,
    yPct: 28,
    whatItIs: "Springtails (Collembola), soil mites, millipedes, and beetles inhabiting litter and humus pores.",
    soilRole: "Shred coarse fallen leaves into tiny fragments, dramatically increasing surface area for fungal and bacterial decay.",
    plantRelationship: "Speed nutrient release and disperse fungal spores along underground crevices.",
    fact: "Springtails earn their name from a folded tail-like furcula that launches them out of reach of predators.",
    mycoLine: "These tiny shredders nibble leaves into confetti so fungi and bacteria can finish decomposing them.",
    topicId: "decomposers",
    relatedTopicIds: ["soil-biodiversity", "forests"],
  },
  {
    id: "roots",
    name: "Plant Roots",
    group: "Vascular Producer",
    scale: "Hair ~10 μm → cm",
    xPct: 44,
    yPct: 68,
    whatItIs: "Living subterranean organs anchoring terrestrial vascular plants and powering soil food webs.",
    soilRole: "Pump photosynthetically fixed sugars and organic acids (exudates) into soil, fueling microbial communities.",
    plantRelationship: "Absorb water and dissolved ions while stabilizing loose mineral particles against erosion.",
    fact: "Keeping continuous living roots in soil year-round is one of the four core USDA NRCS soil health principles.",
    mycoLine: "Roots feed almost everyone down here! Their sugar exudates keep the whole rhizosphere humming.",
    topicId: "roots",
    relatedTopicIds: ["root-systems", "wind-erosion"],
  },
  {
    id: "mycorrhizae",
    name: "Mycorrhizal Associations",
    group: "Plant–Fungal Symbiosis",
    scale: "Hyphae 2–10 μm",
    xPct: 76,
    yPct: 72,
    whatItIs: "Long-term nutritional partnerships between host plant roots and specialized arbuscular or ectomycorrhizal fungi.",
    soilRole: "Extend effective soil exploration volume and stabilize crumbs via sticky glomalin glycoproteins.",
    plantRelationship: "Deliver immobile phosphorus, nitrogen, and water in exchange for host-derived carbon compounds.",
    fact: "Not all plants participate — members of Brassicaceae (mustards, radishes) are typically non-mycorrhizal.",
    mycoLine: "That's me and my partner root trading minerals from tiny pores for sweet photosynthetic carbon.",
    topicId: "mycorrhizae",
    relatedTopicIds: ["fungal-hyphae", "nutrient-cycling"],
  },
];
