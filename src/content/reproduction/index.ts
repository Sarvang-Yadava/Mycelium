import type { BotanicalTopic } from "../schema";
import { SOURCES } from "../sources";

export const REPRODUCTION_TOPICS: BotanicalTopic[] = [
  {
    id: "pollination",
    title: "Pollination Syndromes",
    category: "reproduction",
    subcategory: "Pollen Transfer",
    difficulty: "introductory",
    shortDescription:
      "The transfer of pollen from anther to receptive stigma via wind, water, insects, birds, or bats.",
    introduction:
      "Pollination marks the crucial delivery step bringing male gametophytes (pollen grains) into contact with female reproductive structures—allowing seed plants to reproduce reliably far away from standing water.",
    sections: [
      {
        heading: "Biotic vs. Abiotic Vectors",
        content:
          "Wind-pollinated grasses, oaks, and conifers invest in abundant lightweight pollen and feathery stigmas without showy petals. Animal-pollinated angiosperms invest in floral symmetry, pigments, volatile scents, and nectar matched to bee, moth, bird, or bat sensory systems.",
      },
    ],
    keyFacts: [
      "Roughly 87% of flowering plant species rely at least partially on animal pollination.",
      "Ultraviolet nectar guides invisible to human eyes direct bees straight to floral centers.",
    ],
    examples: ["Wind-borne pine pollen clouds", "Long tubular hummingbird flowers", "Night-blooming moth-pollinated orchids"],
    relatedTopics: ["flowers-fruits-seeds", "fertilization", "angiosperms", "plant-biodiversity"],
    visual: { kind: "blossom", caption: "Pollen vector interface between stamen anther and sticky stigma" },
    sources: [SOURCES.openstaxCh32_1, SOURCES.kewScience],
  },
  {
    id: "fertilization",
    title: "Double Fertilization",
    category: "reproduction",
    subcategory: "Gamete Fusion",
    difficulty: "intermediate",
    shortDescription:
      "The signature angiosperm mechanism forming both embryo and nutritive endosperm inside one ovule.",
    introduction:
      "Once a compatible pollen grain lands on a stigma, it germinates a pollen tube that grows down the style into the ovule. There, angiosperms execute a distinctive double fusion event that avoids wasting food reserves on unfertilized seeds.",
    sections: [
      {
        heading: "Two Simultaneous Unions",
        content:
          "One sperm cell fuses with the egg cell to form the diploid zygote (the future embryo). The second sperm cell fuses with two polar nuclei in the central cell to form triploid endosperm—tissue packed with starch, protein, or oil to nourish the developing embryo.",
      },
    ],
    keyFacts: [
      "Double fertilization conserves maternal energy by triggering nutrient-rich endosperm growth only after fertilization succeeds.",
      "In cereal crops such as wheat, rice, and maize, starchy endosperm forms the staple calorie supply for billions of people.",
    ],
    examples: ["Wheat grain endosperm", "Pea cotyledons absorbing endosperm prior to maturity"],
    relatedTopics: ["pollination", "seed-formation", "flowers-fruits-seeds"],
    visual: { kind: "blossom", caption: "Pollen tube entry and dual nuclear fusion inside the embryo sac" },
    sources: [SOURCES.openstaxCh32_1],
  },
  {
    id: "seed-formation",
    title: "Seed Structure & Dormancy",
    category: "reproduction",
    subcategory: "Embryo Development",
    difficulty: "introductory",
    shortDescription:
      "Desiccation-tolerant survival capsules pairing an arrested embryo, food reserve, and protective coat.",
    introduction:
      "The seed is one of land plants' most transformative evolutionary innovations, allowing offspring to pause growth for months, years, or centuries until temperature, moisture, and light conditions favor survival.",
    sections: [
      {
        heading: "Anatomy of a Mature Seed",
        content:
          "Every seed contains a miniature embryo (radicle, hypocotyl, epicotyl, and one or two cotyledons), nutritive tissue (endosperm or fleshy cotyledons), and a hardened outer seed coat (testa) derived from ovule integuments.",
      },
    ],
    keyFacts: [
      "Orthodox seeds can remain viable for decades when dried and stored cold—the principle behind Kew's Millennium Seed Bank.",
      "Hard seed coats often require scarification (abrasion, fire, or gut passage) before imbibing water.",
    ],
    examples: ["Ancient date palm seeds germinated after millennia", "Fire-triggered serotinous pine cones"],
    relatedTopics: ["fertilization", "germination", "seed-dispersal", "gymnosperms"],
    visual: { kind: "blossom", caption: "Seed coat, cotyledons, embryonic axis, and nutritive tissue" },
    sources: [SOURCES.openstaxCh26, SOURCES.kewScience],
  },
  {
    id: "germination",
    title: "Germination & Establishment",
    category: "reproduction",
    subcategory: "Early Growth",
    difficulty: "introductory",
    shortDescription:
      "Imbibition of water, metabolic reactivation, and radicle emergence launching a new sporophyte.",
    introduction:
      "Germination bridges dormant survival and active photosynthesis. Triggered by water uptake alongside species-specific cues of temperature, oxygen, light, or smoke compounds, stored starch converts into sugars powering rapid embryonic elongation.",
    sections: [
      {
        heading: "Order of Emergence",
        content:
          "The radicle breaks through the seed coat first to anchor the seedling and draw water before delicate leaves open. Only once the shoot emerges above soil and unfolds green cotyledons or true leaves does the young plant become self-sustaining.",
      },
    ],
    keyFacts: [
      "Light-sensitive weed seeds often remain dormant underground until soil disturbance exposes them to brief sunlight.",
      "Oxygen availability is essential during germination because buried seedlings rely wholly on cellular respiration.",
    ],
    examples: ["Bean epigeal emergence lifting cotyledons", "Pea hypogeal germination keeping cotyledons below soil"],
    relatedTopics: ["seed-formation", "roots", "plant-hormones", "cellular-respiration"],
    visual: { kind: "root-system", caption: "Sequential radicle emergence, root hair growth, and cotyledon unfolding" },
    sources: [SOURCES.openstaxCh32_1, SOURCES.openstaxCh30_6],
  },
  {
    id: "seed-dispersal",
    title: "Seed & Fruit Dispersal",
    category: "reproduction",
    subcategory: "Spatial Ecology",
    difficulty: "introductory",
    shortDescription:
      "Strategies carrying offspring away from parent shade via wind, water, animals, or explosive tension.",
    introduction:
      "Because adult plants cannot walk, dispersal governs how species colonize cleared ground, escape specialized soil pathogens beneath parent canopies, and track shifting climate zones across generations.",
    sections: [
      {
        heading: "Four Primary Dispersal Vectors",
        content:
          "Anemochory uses wings or silky plumes for wind travel; hydrochory sends buoyant husks along rivers and oceans; zoochory relies on fleshy rewards or hooked burrs carried by animals; and autochory launches seeds mechanically from drying pods.",
      },
    ],
    keyFacts: [
      "Coconuts remain viable after drifting thousands of kilometers across saltwater currents.",
      "Ant-dispersed woodland herbs attach lipid-rich elaiosomes to their seeds to recruit underground planting.",
    ],
    examples: ["Dandelion pappus parachutes", "Burdock hooked fruits", "Touch-me-not ballistic seed pods"],
    relatedTopics: ["flowers-fruits-seeds", "ecological-succession", "forests"],
    visual: { kind: "canopy", caption: "Wind, water, animal, and ballistic dispersal trajectories" },
    sources: [SOURCES.openstaxCh32_1, SOURCES.openstaxCh45],
  },
];
