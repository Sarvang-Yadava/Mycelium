import type { BotanicalTopic } from "../schema";
import { SOURCES } from "../sources";

export const FUNGI_SOIL_TOPICS: BotanicalTopic[] = [
  {
    id: "mycorrhizae",
    title: "Mycorrhizal Symbioses",
    category: "fungi-soil",
    subcategory: "Plant–Fungal Interface",
    difficulty: "introductory",
    shortDescription:
      "Nutritional partnerships linking soil fungi with more than 80% of terrestrial vascular plant species.",
    introduction:
      "Mycorrhizae ('fungus-roots') date back roughly 400–450 million years, when early rootless land plants relied on fungal partners to extract minerals from raw rock surfaces. Today they remain central to forest and grassland nutrition.",
    sections: [
      {
        heading: "Arbuscular vs. Ectomycorrhizal Forms",
        content:
          "Arbuscular mycorrhizal fungi (Glomeromycotina) penetrate inside root cortical cells to build branched exchange organs called arbuscules; they dominate grasses, crops, and most tropical trees. Ectomycorrhizal fungi form dense sheaths around fine roots and weave between outer cells of pines, oaks, beeches, and birches.",
        terminology: [
          { term: "Arbuscule", definition: "Finely branched intracellular fungal structure specialized for carbon-mineral exchange." },
        ],
      },
      {
        heading: "Evidence vs. Popular Metaphors",
        content:
          "Mineral-for-carbon trade between individual host plants and fungi is solidly verified across greenhouse and field research. However, popular descriptions of common mycorrhizal networks as intentional 'forest internets' or altruistic parent trees remain scientifically contested in mature natural ecosystems.",
      },
    ],
    evidenceNote:
      "Syntheses such as Karst, Jones & Hoeksema (2023, Nature Ecology & Evolution) emphasize that net directional resource sharing and warning signaling across mature forest fungal links are not consistently supported by controlled field experiments.",
    keyFacts: [
      "Brassicaceae plants (mustards, cabbages, radishes) are notable non-mycorrhizal exceptions.",
      "Arbuscular mycorrhizal fungi produce glomalin, a glycoprotein that helps bind soil mineral grains into stable aggregates.",
    ],
    examples: ["Grasses and maize partnering with arbuscular fungi", "Temperate beech and pine ectomycorrhizae"],
    relatedTopics: ["fungal-hyphae", "roots", "nutrient-cycling", "soil-biodiversity"],
    visual: { kind: "hyphae", caption: "Hyphal mantle and intracellular arbuscule nutrient exchange" },
    sources: [SOURCES.usdaNrcs, SOURCES.openstaxCh31_1],
  },
  {
    id: "fungal-hyphae",
    title: "Fungal Hyphae & Mycelial Architecture",
    category: "fungi-soil",
    subcategory: "Fungal Biology",
    difficulty: "intermediate",
    shortDescription:
      "Microscopic chitin-walled filaments 2–10 μm wide weaving through tiny water-filled soil pores.",
    introduction:
      "Most of a fungus's biomass lives hidden inside soil, wood, or litter as an interwoven network of tubular filaments called hyphae. Together these branching threads form the mycelium—a high-surface-area foraging and digestion organ.",
    sections: [
      {
        heading: "Tip Growth & External Digestion",
        content:
          "Hyphae elongate strictly at their microscopic tips using turgor pressure. Because fungal cell walls contain tough chitin rather than cellulose, they can weave cleanly between dense clay and silt particles too narrow for plant root hairs.",
      },
    ],
    keyFacts: [
      "Hyphae secrete hydrolytic enzymes directly into surrounding substrates before absorbing dissolved nutrients.",
      "Intensive mechanical tillage physically severs fragile mycelial networks and accelerates organic carbon loss.",
    ],
    examples: ["White-rot fungal mats on decaying cedar logs", "Gossamer mycorrhizal threads clinging to forest roots"],
    relatedTopics: ["mycorrhizae", "decomposers", "soil-biodiversity"],
    visual: { kind: "hyphae", caption: "Hyphal tip elongation bridging narrow soil aggregate pores" },
    sources: [SOURCES.usdaNrcs, SOURCES.openstaxCh31_1],
  },
  {
    id: "decomposers",
    title: "Saprotrophic Decomposers",
    category: "fungi-soil",
    subcategory: "Recycling Guilds",
    difficulty: "introductory",
    shortDescription:
      "Fungi and soil bacteria dismantling dead lignin, cellulose, and leaves back into plant-available ions.",
    introduction:
      "Without decomposers, Earth's forest floors would bury themselves in undecayed wood and lock away finite reserves of nitrogen, phosphorus, and potassium. Saprotrophic fungi are among the very few organisms capable of breaking down tough woody lignin.",
    sections: [
      {
        heading: "Primary vs. Secondary Decay",
        content:
          "Shredding soil invertebrates fragment coarse litter into smaller pieces, dramatically raising surface area for extracellular fungal and bacterial enzymes that mineralize complex organic polymers into ammonium, nitrate, and phosphate.",
      },
    ],
    keyFacts: [
      "White-rot fungi degrade dark lignin, leaving fibrous pale cellulose behind.",
      "Cool, acidic, waterlogged soils inhibit decomposer activity, creating carbon-rich peatlands.",
    ],
    examples: ["Shelf polypores decaying fallen hardwoods", "Leaf-litter fungi inside temperate humus horizons"],
    relatedTopics: ["nutrient-cycling", "fungal-hyphae", "wetlands", "forests"],
    visual: { kind: "soil-layers", caption: "Litter horizon fragmentation and enzymatic mineralization" },
    sources: [SOURCES.openstaxCh46, SOURCES.usdaNrcs],
  },
  {
    id: "soil-biodiversity",
    title: "Soil Biodiversity & Food Webs",
    category: "fungi-soil",
    subcategory: "Rhizosphere Ecology",
    difficulty: "introductory",
    shortDescription:
      "The living matrix of bacteria, fungi, protozoa, nematodes, and earthworms sustaining healthy soil.",
    introduction:
      "The USDA Natural Resources Conservation Service defines soil health as the continued capacity of soil to function as a vital living ecosystem. Just a single gram of fertile topsoil can host thousands of microbial taxa interacting closely with root exudates.",
    sections: [
      {
        heading: "Four Soil Health Principles",
        content:
          "NRCS conservation guidance highlights four practices protecting soil biology: minimize physical disturbance, maximize surface cover, maximize plant biodiversity, and maintain continuous living roots supplying steady carbon exudates to microbes.",
      },
    ],
    keyFacts: [
      "Root exudates (sugars, amino acids, organic acids) shape microbial community composition within 1–3 mm of roots.",
      "Protozoa and nematodes grazing on bacteria release plant-available nitrogen directly in the rhizosphere.",
    ],
    examples: ["No-till diverse cover crop fields", "Undisturbed old-growth woodland humus"],
    relatedTopics: ["roots", "mycorrhizae", "nutrient-cycling", "habitat-restoration"],
    visual: { kind: "soil-layers", caption: "Trophic interactions linking living roots, microbes, and soil fauna" },
    sources: [SOURCES.usdaNrcs, SOURCES.openstaxCh46],
  },
  {
    id: "nutrient-cycling",
    title: "Biogeochemical Nutrient Cycling",
    category: "fungi-soil",
    subcategory: "Elemental Flux",
    difficulty: "intermediate",
    shortDescription:
      "Closed-loop movement of carbon, nitrogen, phosphorus, and water between atmosphere, flora, and earth.",
    introduction:
      "Energy flows once through ecosystems from sunlight to heat, whereas essential elements cycle repeatedly. Plants serve as the primary gateway turning atmospheric CO₂ and inorganic soil ions into living biomass.",
    sections: [
      {
        heading: "Nitrogen Fixation & Phosphorus Mobility",
        content:
          "Although N₂ dominates Earth's atmosphere, plants cannot absorb it directly without nitrogen-fixing bacteria (such as Rhizobium in legume root nodules) converting N₂ into ammonia. Meanwhile, phosphorus binds tightly to soil minerals, making root hairs and mycorrhizal hyphae indispensable for uptake.",
      },
    ],
    keyFacts: [
      "Legumes enrich nitrogen-poor soils through symbiotic root nodules housing nitrogen-fixing bacteria.",
      "Phosphorus lacks a significant gaseous atmospheric phase and relies heavily on local soil recycling.",
    ],
    examples: ["Clover and alder root nodules", "Forest floor phosphorus recycling via humus decay"],
    relatedTopics: ["decomposers", "mycorrhizae", "soil-biodiversity", "photosynthesis", "root-nodules"],
    visual: { kind: "soil-layers", caption: "Carbon, nitrogen, and phosphorus exchange loops in the biosphere" },
    sources: [SOURCES.openstaxCh46, SOURCES.openstaxCh31_1],
  },
  {
    id: "root-nodules",
    title: "Root Nodules & Nitrogen Fixation",
    category: "fungi-soil",
    subcategory: "Bacterial Symbiosis",
    difficulty: "intermediate",
    shortDescription:
      "Specialized root swellings housing nitrogen-fixing bacteria that convert atmospheric N₂ into plant-usable ammonia.",
    introduction:
      "Although nitrogen gas makes up roughly 78% of Earth's atmosphere, plants cannot absorb N₂ directly. Legumes (peas, clover, beans, acacias) and actinorhizal trees such as alders solve this limitation by inviting soil bacteria inside engineered root nodules.",
    sections: [
      {
        heading: "How the Nodule Protects Nitrogenase",
        content:
          "Inside legume nodules, Rhizobium bacteria differentiate into bacteroids producing nitrogenase — an enzyme inactivated by excess oxygen. Host plants manufacture pink iron-rich leghemoglobin to buffer oxygen levels, supplying ATP-rich sugars in exchange for ammonia.",
        terminology: [
          { term: "Leghemoglobin", definition: "Oxygen-binding pigment keeping root nodule interiors low enough in free O₂ for nitrogenase activity." },
        ],
      },
    ],
    keyFacts: [
      "Slicing open an active nitrogen-fixing legume nodule reveals a faint rosy-pink interior from leghemoglobin.",
      "Cover cropping with clover or vetch naturally enriches depleted soils with nitrogen.",
    ],
    examples: ["Clover and field pea Rhizobium nodules", "Alder (Alnus) Frankia actinorhizal nodules"],
    relatedTopics: ["nutrient-cycling", "roots", "soil-biodiversity", "habitat-restoration"],
    visual: { kind: "root-system", caption: "Root cortex swelling enclosing oxygen-buffered symbiotic bacteria" },
    sources: [SOURCES.openstaxCh31_1, SOURCES.usdaNrcs],
  },
  {
    id: "soil-horizons",
    title: "Soil Formation & Master Horizons",
    category: "fungi-soil",
    subcategory: "Pedology",
    difficulty: "introductory",
    shortDescription:
      "How parent rock, climate, organisms, topography, and time differentiate vertical layers (O, A, E, B, C, R).",
    introduction:
      "Soil is far more than crushed rock. Over centuries to millennia, weathering, decaying litter, percolating rainwater, and burrowing organisms organize soil into distinct horizontal layers called horizons — described by USDA NRCS soil scientists using the master letters O, A, E, B, C, and R.",
    sections: [
      {
        heading: "Not Every Soil Contains All Six Horizons",
        content:
          "A forest soil under steady rainfall may develop distinct O, A, E, B, C, and R horizons, whereas a young river floodplain, arid desert, or plowed farm field often lacks an O or E horizon entirely. Horizons reflect local history, vegetation cover, and drainage.",
        terminology: [
          { term: "Eluviation (E horizon)", definition: "Downward washing out of clay, iron, and organic matter by percolating rainwater." },
          { term: "Illuviation (B horizon)", definition: "Accumulation of leached clay, iron oxides, and minerals inside the subsoil." },
        ],
      },
    ],
    keyFacts: [
      "The five classic soil-forming factors are climate, organisms, relief (topography), parent material, and time.",
      "Topsoil (A horizon) builds slowly while improper disturbance can lose decades of humus in a few seasons.",
    ],
    examples: ["Acidic conifer podzol with pale leached E horizon", "Deep prairie mollisol with dark thick A horizon"],
    relatedTopics: ["soil-biodiversity", "wind-erosion", "roots", "nutrient-cycling"],
    visual: { kind: "soil-layers", caption: "Vertical master horizon sequence O → A → E → B → C → R" },
    sources: [SOURCES.usdaNrcs, SOURCES.openstaxCh46],
  },
  {
    id: "wind-erosion",
    title: "Wind Erosion & Vegetation Cover",
    category: "fungi-soil",
    subcategory: "Soil Conservation",
    difficulty: "introductory",
    shortDescription:
      "How moving air detaches dry, exposed topsoil particles — and how living roots and canopy cover protect them.",
    introduction:
      "USDA NRCS defines wind erosion as the detachment and transport of soil particles by wind. Exposed, dry, loose topsoil rich in organic matter is the most vulnerable fraction; deeper compacted subsoil and bedrock remain comparatively stable.",
    sections: [
      {
        heading: "Creep, Saltation, and Suspension",
        content:
          "Heavy sand grains roll across the ground (creep), medium grains bounce along in short hops knocking loose neighboring crumbs (saltation), and fine nutrient-rich silt and organic dust lift high into suspension where winds carry them long distances.",
      },
      {
        heading: "Why Roots & Cover Matter",
        content:
          "Living vegetation slows air velocity at ground level, shields loose aggregates from bouncing grains, and anchors mineral particles with fibrous roots and sticky fungal exudates such as glomalin. Soil moisture, texture, surface roughness, and wind speed jointly govern erosion severity.",
      },
    ],
    keyFacts: [
      "Saltation (bouncing mid-size grains) accounts for the majority of wind-driven topsoil detachment.",
      "Maintaining continuous living roots and surface residue is the primary defense recommended by USDA NRCS.",
    ],
    examples: ["Prairie grass mats preventing Dust Bowl-scale loss", "Vegetated coastal dunes stabilized by marram grass"],
    relatedTopics: ["soil-horizons", "root-systems", "grasslands", "habitat-restoration"],
    visual: { kind: "soil-layers", caption: "Horizontal wind shear mobilizing dry topsoil via creep, saltation, and suspension" },
    sources: [SOURCES.usdaNrcs, SOURCES.openstaxCh47],
  },
];
