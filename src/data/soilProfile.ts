export type HorizonCode = "O" | "A" | "E" | "B" | "C" | "R";

export interface SoilProfileHorizon {
  code: HorizonCode;
  name: string;
  subtitle: string;
  typicalDepth: string;
  /** Relative vertical percentage height within the profile SVG/canvas */
  heightPct: number;
  baseColor: string;
  accentColor: string;
  textureNotes: string;
  composition: string;
  rootAndOrganismRole: string;
  scientificFact: string;
  mycoNote: string;
  topicId: string;
  relatedTopicIds: string[];
  /** Indicates whether this horizon is present only in certain soils */
  conditionalNote?: string;
}

/**
 * Six USDA NRCS master soil horizons (O, A, E, B, C, R).
 * Explicitly notes that individual soil profiles vary and need not contain every horizon.
 */
export const MASTER_HORIZONS: SoilProfileHorizon[] = [
  {
    code: "O",
    name: "O Horizon — Organic Layer",
    subtitle: "Surface Litter & Humus",
    typicalDepth: "0 – 5 cm",
    heightPct: 12,
    baseColor: "#243a24",
    accentColor: "#637f52",
    textureNotes: "Spongy fallen leaves, pine needles, moss rhizoids, fibrous humus",
    composition: "Primarily decaying plant and animal residues over thin dark humus.",
    rootAndOrganismRole:
      "Teems with saprotrophic fungi, springtails, mites, and surface feeder roots that buffer moisture and temperature swings.",
    scientificFact:
      "Common in undisturbed forests and wetlands, yet frequently thin or absent on plowed agricultural fields and arid deserts.",
    mycoNote:
      "Soil isn't just dirt! This leafy quilt insulates the floor and feeds decomposers breaking down tough woody lignin.",
    topicId: "decomposers",
    relatedTopicIds: ["soil-horizons", "nutrient-cycling", "forests"],
    conditionalNote: "Common in forests; often absent in cultivated soils.",
  },
  {
    code: "A",
    name: "A Horizon — Topsoil",
    subtitle: "Mineral–Organic Active Zone",
    typicalDepth: "5 – 25 cm",
    heightPct: 20,
    baseColor: "#3a2e22",
    accentColor: "#6d5841",
    textureNotes: "Crumbly dark loam rich in humus, fine mineral grains, dense roots",
    composition: "Weathered mineral particles darkened by humified organic matter.",
    rootAndOrganismRole:
      "Peak zone of fine roots, root hairs, mycorrhizal hyphae, bacteria, earthworms, and soil-binding glomalin aggregates.",
    scientificFact:
      "Because nutrient-rich topsoil sits exposed right beneath surface litter, dry bare A horizons are the most vulnerable to wind erosion.",
    mycoNote:
      "My favorite neighborhood! Most fine roots, bacteria, and mycorrhizal threads live right here in the dark crumbly topsoil.",
    topicId: "soil-biodiversity",
    relatedTopicIds: ["wind-erosion", "mycorrhizae", "roots"],
  },
  {
    code: "E",
    name: "E Horizon — Eluvial Layer",
    subtitle: "Leached Zone (Variable Presence)",
    typicalDepth: "25 – 38 cm",
    heightPct: 12,
    baseColor: "#7e7869",
    accentColor: "#a8a08e",
    textureNotes: "Pale, gritty sand and silt grains stripped of dark pigments",
    composition: "Resistant quartz sand and silt left after clay, iron, and organic matter leach downward.",
    rootAndOrganismRole:
      "Fewer nutrients and organic matter remain here, so roots mainly pass downward through the E horizon toward deeper B-horizon moisture.",
    scientificFact:
      "Not every soil has an E horizon! It forms most clearly in older, moist, acidic forest soils where percolating rain washes minerals downward (eluviation).",
    mycoNote:
      "Spot this paler stripe? Rainwater slowly rinsed dark humus and clay right through it — only some developed forest soils show an E horizon.",
    topicId: "soil-horizons",
    relatedTopicIds: ["nutrient-cycling", "forests", "xylem-water-transport"],
    conditionalNote: "Present only in certain leached, often forested soils.",
  },
  {
    code: "B",
    name: "B Horizon — Subsoil",
    subtitle: "Accumulation (Illuvial) Zone",
    typicalDepth: "38 – 74 cm",
    heightPct: 22,
    baseColor: "#5c432e",
    accentColor: "#8c6543",
    textureNotes: "Denser blocky clay, subtle iron-ochre mottling, structural roots",
    composition: "Accumulated silicate clay, iron and aluminum oxides, or carbonates washed down from above.",
    rootAndOrganismRole:
      "Deep taproots and woody anchor roots reach here for mechanical support and stored seasonal moisture during dry weeks.",
    scientificFact:
      "Warmer rust-ochre hues in many B horizons come from iron oxide coatings left by centuries of downward mineral illuviation.",
    mycoNote:
      "Everything rinsed out of the upper layers settles here over centuries. Deep taproots tap into B-horizon moisture when summer dries the surface.",
    topicId: "root-systems",
    relatedTopicIds: ["soil-horizons", "roots", "xylem-water-transport"],
  },
  {
    code: "C",
    name: "C Horizon — Parent Material",
    subtitle: "Partially Weathered Substratum",
    typicalDepth: "74 – 105 cm",
    heightPct: 18,
    baseColor: "#635c50",
    accentColor: "#8c8476",
    textureNotes: "Coarse fragmented stones, fractured cobbles, unweathered silt",
    composition: "Unconsolidated weathered rock, glacial till, or alluvium little altered by soil biology.",
    rootAndOrganismRole:
      "Minimal organic matter and rare microbial life; only deep crack-seeking roots penetrate fractures between rock fragments.",
    scientificFact:
      "The mineral chemistry of the C horizon heavily shapes the texture, pH, and drainage of the overlying topsoil.",
    mycoNote:
      "Down here biology thins out sharply — this broken stone is the raw mineral ancestor slowly weathering into future soil.",
    topicId: "soil-horizons",
    relatedTopicIds: ["nutrient-cycling", "ecological-succession"],
  },
  {
    code: "R",
    name: "R Horizon — Bedrock",
    subtitle: "Consolidated Rock Foundation",
    typicalDepth: "105+ cm",
    heightPct: 16,
    baseColor: "#3a3c3b",
    accentColor: "#5c605e",
    textureNotes: "Continuous dense granite, sandstone, basalt, or limestone strata",
    composition: "Hard, continuous consolidated bedrock underlying the soil profile.",
    rootAndOrganismRole:
      "Virtually impenetrable to roots except along narrow tectonic or freeze-thaw fissures where water collects.",
    scientificFact:
      "Over geological time, chemical weathering by water, lichen acids, and roots slowly cracks the top of bedrock into new C-horizon material.",
    mycoNote:
      "We've hit bedrock! Plant roots stop here unless a lucky crack holds rainwater — from solid rock downward, geology takes over.",
    topicId: "soil-horizons",
    relatedTopicIds: ["mosses-bryophytes", "ecological-succession"],
  },
];

export const UNDERGROUND_KNOWLEDGE_CHAINS = [
  {
    id: "chain-water",
    title: "Water & Mineral Pathway",
    topicIds: ["roots", "root-systems", "xylem-water-transport", "transpiration"],
  },
  {
    id: "chain-fungi",
    title: "Mycorrhizal Exchange",
    topicIds: ["mycorrhizae", "fungal-hyphae", "nutrient-cycling", "soil-biodiversity"],
  },
  {
    id: "chain-stability",
    title: "Roots & Erosion Defense",
    topicIds: ["root-systems", "grasslands", "wind-erosion", "habitat-restoration"],
  },
  {
    id: "chain-decay",
    title: "Litter to Fertility",
    topicIds: ["decomposers", "soil-horizons", "nutrient-cycling", "root-nodules"],
  },
];
