import type { BotanicalTopic } from "../schema";
import { SOURCES } from "../sources";

export const ECOSYSTEMS_TOPICS: BotanicalTopic[] = [
  {
    id: "forests",
    title: "Forest Ecosystems",
    category: "ecosystems",
    subcategory: "Terrestrial Biomes",
    difficulty: "introductory",
    shortDescription:
      "Vertically stratified woody biomes regulating global rainfall recycling, albedo, and terrestrial carbon.",
    introduction:
      "Covering roughly one-third of Earth's land surface, forests span equatorial rainforests, temperate deciduous and coastal conifer woodlands, and circumpolar boreal taiga—each shaped by temperature, moisture, and soil depth.",
    sections: [
      {
        heading: "Canopy Layers & Microclimates",
        content:
          "Emergent crowns, closed canopies, shaded understories, shrub layers, and mossy forest floors create stacked light and humidity gradients supporting distinct plant communities within a single hectare.",
      },
    ],
    keyFacts: [
      "Forests store immense carbon stocks both in standing woody biomass and in deep undisturbed soil organic matter.",
      "Transpiration from dense canopies contributes moisture driving inland cloud formation and precipitation.",
    ],
    examples: ["Pacific Northwest temperate rainforests", "Amazonian lowland evergreen forest", "Boreal spruce taiga"],
    relatedTopics: ["transpiration", "xylem-water-transport", "reforestation", "mycorrhizae"],
    visual: { kind: "canopy", caption: "Vertical stratification from forest floor humus to sunlit crown" },
    sources: [SOURCES.openstaxCh44, SOURCES.openstaxCh46],
  },
  {
    id: "grasslands",
    title: "Grasslands & Savannas",
    category: "ecosystems",
    subcategory: "Terrestrial Biomes",
    difficulty: "introductory",
    shortDescription:
      "Open graminoid landscapes shaped by seasonal drought, grazing herbivores, fire, and deep root carbon.",
    introduction:
      "Where precipitation is too scarce for closed canopy forests yet ample enough to prevent desert formation, perennial grasses dominate. Because their growing meristems sit low at or below soil level, grasses rebound rapidly after fire or grazing.",
    sections: [
      {
        heading: "Below-Ground Resilience",
        content:
          "Grasslands build some of Earth's deepest, darkest fertile soils (mollisols). Centuries of fine fibrous root turnover pump stable organic carbon meters beneath the surface, insulating stored carbon even when surface fires burn.",
      },
    ],
    keyFacts: [
      "Unlike forest trees, most grassland carbon resides safely below ground in roots and soil organic matter.",
      "Seasonal wildfires clear accumulated thatch and return mineral ash to regenerating perennial crowns.",
    ],
    examples: ["North American tallgrass prairie", "East African savannas", "Eurasian steppe"],
    relatedTopics: ["root-systems", "soil-biodiversity", "habitat-restoration"],
    visual: { kind: "root-system", caption: "Deep perennial prairie root mats exceeding above-ground blade height" },
    sources: [SOURCES.openstaxCh44, SOURCES.usdaNrcs],
  },
  {
    id: "wetlands",
    title: "Wetlands & Peatlands",
    category: "ecosystems",
    subcategory: "Hydrological Biomes",
    difficulty: "intermediate",
    shortDescription:
      "Water-saturated ecosystems filtering pollutants, buffering floods, and locking away ancient carbon.",
    introduction:
      "Marshes, swamps, mangroves, and boreal peat bogs bridge terrestrial and aquatic worlds. Plants inhabiting wetlands survive periodic or permanent oxygen-poor soils through hollow aerenchyma air tubes, prop roots, or acid-tolerant cushions.",
    sections: [
      {
        heading: "Global Carbon Archives",
        content:
          "In northern Sphagnum peatlands, cold acidic water halts rapid bacterial decomposition. Over millennia, dead moss compresses into deep peat deposits storing disproportionate carbon per hectare compared to mineral-soil forests.",
      },
    ],
    keyFacts: [
      "Wetlands absorb flood surges like natural sponges and trap excess agricultural nitrogen and sediment.",
      "Draining peatlands exposes ancient organic matter to oxygen, flipping them from carbon sinks into carbon emitters.",
    ],
    examples: ["Sphagnum raised bogs", "Coastal mangrove estuaries", "Temperate cattail marshes"],
    relatedTopics: ["mosses-bryophytes", "carnivorous-plants", "cellular-respiration", "species-sphagnum-magellanicum"],
    visual: { kind: "soil-layers", caption: "Waterlogged peat accumulation slowing anaerobic decomposition" },
    sources: [SOURCES.openstaxCh44, SOURCES.kewScience],
  },
  {
    id: "deserts",
    title: "Desert & Arid Ecosystems",
    category: "ecosystems",
    subcategory: "Terrestrial Biomes",
    difficulty: "introductory",
    shortDescription:
      "Water-limited landscapes showcasing specialized water-banking, ephemeral blooms, and fog capture.",
    introduction:
      "Receiving sparse or highly unpredictable rainfall, deserts host plants that either evade drought as dormant seeds (ephemerals), tolerate extreme tissue drying, or store reserves inside succulent stems and deep subterranean tubers.",
    sections: [
      {
        heading: "Spacing & Biological Soil Crusts",
        content:
          "Wide spacing between arid shrubs reduces direct root competition for fleeting rain. Between vascular plants, thin biological crusts of cyanobacteria, lichens, and mosses stabilize loose desert sands against wind erosion.",
      },
    ],
    keyFacts: [
      "In the coastal Namib Desert, fog condensation supplies essential moisture for endemic plants such as Welwitschia.",
      "Many desert ephemerals germinate, flower, and set seed within a few short weeks after rare rains.",
    ],
    examples: ["Sonoran saguaro scrub", "Namib fog desert", "Atacama blooming desert events"],
    relatedTopics: ["extreme-adaptations", "species-welwitschia-mirabilis", "transpiration"],
    visual: { kind: "species-plate", caption: "Water conservation strategies: deep roots, spines, and fog capture" },
    sources: [SOURCES.openstaxCh44],
  },
  {
    id: "ecological-succession",
    title: "Ecological Succession",
    category: "ecosystems",
    subcategory: "Community Dynamics",
    difficulty: "intermediate",
    shortDescription:
      "Sequential turnover of plant communities following volcanic exposure, glaciation, fire, or windthrow.",
    introduction:
      "Plant communities are never static. As pioneer species colonize bare substrates, they weather minerals, shade soil, and deposit organic litter—gradually altering conditions enough for taller, slower-growing competitors to establish.",
    sections: [
      {
        heading: "Primary vs. Secondary Succession",
        content:
          "Primary succession begins on lifeless rock, lava, or glacial moraine lacking soil, often starting with lichens and mosses. Secondary succession unfolds where disturbance (such as wildfire or storm clearing) removes vegetation while leaving living seed banks and soil biology intact.",
      },
    ],
    keyFacts: [
      "Nitrogen-fixing pioneer shrubs like alder accelerate soil enrichment ahead of late-successional conifers.",
      "Healthy landscapes maintain a mosaic of successional ages supporting higher overall biodiversity.",
    ],
    examples: ["Recolonization of Mount St. Helens tephra", "Temperate forest recovery after windthrow gaps"],
    relatedTopics: ["mosses-bryophytes", "seed-dispersal", "reforestation", "habitat-restoration"],
    visual: { kind: "canopy", caption: "Progression from pioneer lichens and herbs to mature canopy trees" },
    sources: [SOURCES.openstaxCh45],
  },
  {
    id: "mangrove-ecosystems",
    title: "Mangrove Coastlines & Blue Carbon",
    category: "ecosystems",
    subcategory: "Coastal Biomes",
    difficulty: "intermediate",
    shortDescription:
      "Salt-tolerant intertidal forests anchoring tropical shorelines with prop roots, pneumatophores, and anoxic mud.",
    introduction:
      "Mangroves bridge land and ocean along sheltered tropical and subtropical coasts. Unlike terrestrial forests, mangrove species cope simultaneously with daily tidal flooding, shifting salinity, and oxygen-depleted mudflat sediments.",
    sections: [
      {
        heading: "Diverse Salt & Oxygen Strategies",
        content:
          "Different mangrove lineages solve coastal stress differently: red mangroves (Rhizophora mangle) use arching prop roots and largely exclude salts at root membranes, whereas black mangroves (Avicennia germinans) extend vertical snorkel-like pneumatophores upward into air and secrete excess salts via leaf glands.",
      },
      {
        heading: "Coastal Buffering & Carbon",
        content:
          "Interlocking root webs dampen storm-wave energy, trap fine sediment, shelter juvenile fish, and bury organic litter slowly in oxygen-poor mud—building dense 'blue carbon' coastal soils.",
      },
    ],
    keyFacts: [
      "Viviparous propagules germinate directly on the parent tree before dropping into tidal water to disperse.",
      "Oxygen-poor mud slows microbial decomposition, helping mangrove sediments store long-term organic carbon.",
    ],
    examples: ["Rhizophora mangle red mangrove prop-root fringes", "Avicennia germinans pneumatophore flats"],
    relatedTopics: ["wetlands", "extreme-adaptations", "roots", "species-zostera-marina"],
    visual: { kind: "root-system", caption: "Aerial prop roots and pneumatophores emerging from tidal mud" },
    sources: [SOURCES.kewPowo, SOURCES.faoForestry, SOURCES.smithsonianNatHist],
  },
  {
    id: "arctic-tundra",
    title: "Arctic & Alpine Tundra",
    category: "ecosystems",
    subcategory: "Cold Biomes",
    difficulty: "introductory",
    shortDescription:
      "Treeless high-latitude and high-mountain ecosystems defined by permafrost, harsh winds, and fleeting summers.",
    introduction:
      "Across Arctic coastlines and alpine peaks above treeline, low temperatures, frozen subsoil (permafrost), persistent winds, and short snow-free summers restrict plant stature and shape compact, perennial survival forms.",
    sections: [
      {
        heading: "Cushion Forms & Shallow Roots",
        content:
          "Low-growing cushion plants like moss campion (Silene acaulis) hug rock surfaces tightly, trapping a thin boundary layer of solar-warmed air inside their canopy while resisting mechanical wind shear. Shallow root systems remain confined above seasonally frozen permafrost.",
      },
    ],
    keyFacts: [
      "Many tundra perennials form flower buds a full season in advance to bloom rapidly once snow melts.",
      "Lichens—symbiotic partnerships between fungi and photosynthetic algae or cyanobacteria—colonize bare tundra rock alongside mosses.",
    ],
    examples: ["Silene acaulis cushion mounds", "Salix arctica dwarf prostrate willow", "Caribou lichen mats"],
    relatedTopics: ["mosses-bryophytes", "extreme-adaptations", "deserts", "species-pinus-longaeva"],
    visual: { kind: "canopy", caption: "Low-growing cushion flora above seasonally thawed permafrost" },
    sources: [SOURCES.natGeoEducation, SOURCES.kewPowo, SOURCES.openstaxCh44],
  },
];
