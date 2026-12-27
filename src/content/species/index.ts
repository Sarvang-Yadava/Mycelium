import type { BotanicalTopic } from "../schema";
import { SOURCES } from "../sources";

export const SPECIES_TOPICS: BotanicalTopic[] = [
  {
    id: "species-dryopteris-expansa",
    title: "Spreading Wood Fern",
    category: "species",
    subcategory: "Temperate Fern",
    difficulty: "introductory",
    shortDescription:
      "Our featured hero specimen: a finely divided understory fern anchoring damp northern forests.",
    introduction:
      "Dryopteris expansa thrives across cool, humid coniferous and mixed old-growth woodlands of the Northern Hemisphere. Its feathery triangular fronds capture scarce dappled sunlight while creeping scaly rhizomes stabilize mossy humus.",
    speciesMeta: {
      scientificName: "Dryopteris expansa",
      commonName: "Spreading wood fern",
      family: "Polypodiaceae (formerly Dryopteridaceae)",
      nativeRange: "Circumpolar temperate & boreal Northern Hemisphere",
      growthForm: "Perennial herbaceous fern",
      conservationNote: "Widespread; sensitive to old-growth forest drying",
    },
    sections: [
      {
        heading: "Understory Light Architecture",
        content:
          "Broad, finely dissected bipinnate-to-tripinnate fronds maximize photon absorption beneath dense conifer crowns while shedding heavy raindrops cleanly without tearing.",
      },
    ],
    keyFacts: [
      "Serves as the visual herbarium specimen featured in Mycelium's Prologue.",
      "Partners with arbuscular mycorrhizal fungi inside humid organic topsoil.",
    ],
    examples: ["Mossy nurse logs in Pacific Northwest temperate forests"],
    relatedTopics: ["ferns-pteridophytes", "roots", "forests"],
    visual: { kind: "species-plate", caption: "Dryopteris expansa pressed frond and rhizome architecture" },
    sources: [SOURCES.kewPowo, SOURCES.gbif, SOURCES.openstaxCh25],
  },
  {
    id: "species-sequoia-sempervirens",
    title: "Coast Redwood",
    category: "species",
    subcategory: "Tallest Conifer",
    difficulty: "introductory",
    shortDescription:
      "Fog-drinking Pacific conifer reaching heights past 115 meters via lignified xylem hydraulics.",
    introduction:
      "Restricted to a narrow coastal fog belt of northern California and southern Oregon, Sequoia sempervirens holds the record as Earth's tallest living tree species, surviving over two millennia through fire-resistant tannin-rich bark.",
    speciesMeta: {
      scientificName: "Sequoia sempervirens",
      commonName: "Coast redwood",
      family: "Cupressaceae",
      nativeRange: "Coastal California & southwestern Oregon, USA",
      growthForm: "Evergreen coniferous tree",
      conservationNote: "Endangered (historic logging of old-growth groves)",
    },
    sections: [
      {
        heading: "Fog Drip & Crown Soil Mats",
        content:
          "Upper foliage directly absorbs summer coastal fog and condenses water droplets falling to shallow roots below. Decaying needles suspended high in old-growth branches form canopy soil mats hosting epiphytic ferns.",
      },
    ],
    keyFacts: [
      "Can resprout vigorously from underground burls after wildfire or storm damage.",
      "Water inside highest foliage sits under extreme negative tension pulled continuously up xylem tracheids.",
    ],
    examples: ["Old-growth alluvial flats in Redwood National Park"],
    relatedTopics: ["xylem-water-transport", "gymnosperms", "forests"],
    visual: { kind: "canopy", caption: "Fog condensation and towering xylem water column lift" },
    sources: [SOURCES.kewPowo, SOURCES.gbif, SOURCES.openstaxCh30_5],
  },
  {
    id: "species-ginkgo-biloba",
    title: "Ginkgo",
    category: "species",
    subcategory: "Living Relic Lineage",
    difficulty: "introductory",
    shortDescription:
      "The sole surviving species of an ancient gymnosperm order recognized by fan-shaped leaves.",
    introduction:
      "Nearly unchanged in leaf silhouette since the Jurassic period, Ginkgo biloba is prized worldwide for its dichotomous fan-shaped venation, resilience against urban air stress, and brilliant uniform golden autumn drop.",
    speciesMeta: {
      scientificName: "Ginkgo biloba",
      commonName: "Ginkgo / Maidenhair tree",
      family: "Ginkgoaceae",
      nativeRange: "Refugial pockets in eastern & southwestern China",
      growthForm: "Deciduous gymnosperm tree",
      conservationNote: "Endangered in the wild; widely cultivated globally",
    },
    sections: [
      {
        heading: "Ancient Reproductive Biology",
        content:
          "Unlike conifers, ginkgo trees are strictly dioecious (separate male and female individuals) and still retain rare motile flagellated sperm delivered to ovules inside pollen tubes—a vivid glimpse into seed plant evolution.",
      },
    ],
    keyFacts: [
      "Each vein inside a ginkgo leaf splits repeatedly into two equal forks (dichotomous venation).",
      "Individual cultivated temple specimens exceed 1,000 years in age.",
    ],
    examples: ["Urban street canopies tolerant of compacted soils"],
    relatedTopics: ["gymnosperms", "plant-biodiversity", "leaves"],
    visual: { kind: "leaf-cross", caption: "Fan-shaped blade showing dichotomous forked venation" },
    sources: [SOURCES.kewPowo, SOURCES.gbif, SOURCES.openstaxCh26],
  },
  {
    id: "species-welwitschia-mirabilis",
    title: "Welwitschia",
    category: "species",
    subcategory: "Desert Specialist",
    difficulty: "intermediate",
    shortDescription:
      "A bizarre Namib Desert gymnosperm growing just two endlessly elongating leaves for over a millennium.",
    introduction:
      "Endemic to fog-swept gravel plains of Namibia and southern Angola, Welwitschia mirabilis breaks conventional plant silhouettes: a squat woody crown produces only two permanent strap-like leaves that split and weather into ribbons across the sand.",
    speciesMeta: {
      scientificName: "Welwitschia mirabilis",
      commonName: "Welwitschia",
      family: "Welwitschiaceae",
      nativeRange: "Namib Desert (Namibia & Angola)",
      growthForm: "Perennial desert gymnosperm",
      conservationNote: "Listed within specialized arid conservation monitoring",
    },
    sections: [
      {
        heading: "Basal Meristem Survival",
        content:
          "Unlike ordinary leaves that stop expanding at maturity, Welwitschia leaves grow continuously from a basal meristem sheltered near the ground, steadily replacing sun-bleached outer tips.",
      },
    ],
    keyFacts: [
      "Radiocarbon dating indicates large wild specimens live 1,000 to over 1,500 years.",
      "Dense stomata on both leaf surfaces capture early morning coastal fog moisture.",
    ],
    examples: ["Ancient individuals in the Namib-Naukluft plains"],
    relatedTopics: ["deserts", "extreme-adaptations", "gymnosperms"],
    visual: { kind: "species-plate", caption: "Paired endlessly growing strap leaves and deep woody taproot" },
    sources: [SOURCES.kewPowo, SOURCES.gbif, SOURCES.kewScience],
  },
  {
    id: "species-dionaea-muscipula",
    title: "Venus Flytrap",
    category: "species",
    subcategory: "Carnivorous Angiosperm",
    difficulty: "introductory",
    shortDescription:
      "Wetland native firing rapid leaf-hinge snap traps triggered by electrical counting impulses.",
    introduction:
      "Native exclusively to nutrient-poor pine savannas and acidic bogs along the coastal Carolinas of the United States, Dionaea muscipula supplements scarce nitrogen by capturing insects inside hinged reddish leaf lobes.",
    speciesMeta: {
      scientificName: "Dionaea muscipula",
      commonName: "Venus flytrap",
      family: "Droseraceae",
      nativeRange: "Coastal North & South Carolina, USA",
      growthForm: "Small rosette perennial",
      conservationNote: "Vulnerable (habitat loss & poaching)",
    },
    sections: [
      {
        heading: "Two-Touch Action Potentials",
        content:
          "Each lobe carries sensitive trigger hairs. Bending one hair fires an electrical action potential across the leaf; only if a second hair is stimulated within roughly 20 seconds does the trap snap shut via rapid cell-wall elasticity and water shift—preventing wasted closure on raindrops.",
      },
    ],
    keyFacts: [
      "Requires full sunlight and nutrient-poor acidic peat-sand soils to thrive.",
      "Digestive enzymes break down prey proteins over several days before lobes reopen.",
    ],
    examples: ["Longleaf pine savanna pocosin margins"],
    relatedTopics: ["carnivorous-plants", "wetlands", "extreme-adaptations"],
    visual: { kind: "species-plate", caption: "Hinged lamina lobes showing sensitive trigger hairs" },
    sources: [SOURCES.kewPowo, SOURCES.gbif, SOURCES.kewScience],
  },
  {
    id: "species-sphagnum-magellanicum",
    title: "Magellan's Peat Moss",
    category: "species",
    subcategory: "Ecosystem Engineer",
    difficulty: "intermediate",
    shortDescription:
      "Sponge-like bog moss acidifying wetlands and accumulating carbon across thousands of years.",
    introduction:
      "Sphagnum mosses construct raised bogs from the bottom up. Their specialized hollow hyaline cells hold remarkably large volumes of rainwater, while ion-exchange chemistry releases hydrogen ions that make surrounding water strongly acidic.",
    speciesMeta: {
      scientificName: "Sphagnum magellanicum",
      commonName: "Magellan's peat moss",
      family: "Sphagnaceae",
      nativeRange: "Cool temperate & subpolar bogs (Americas; sister taxa circumpolar)",
      growthForm: "Non-vascular peat-forming moss",
      conservationNote: "Peatland habitats threatened by drainage & extraction",
    },
    sections: [
      {
        heading: "Slow Decay & Carbon Storage",
        content:
          "By keeping bogs cold, saturated, oxygen-poor, and acidic, Sphagnum halts rapid microbial decay—locking organic carbon away inside deep layered peat.",
      },
    ],
    keyFacts: [
      "Can absorb up to 15–20 times its own dry weight in rainwater.",
      "Pollen trapped inside dated Sphagnum peat cores preserves multi-millennial climate records.",
    ],
    examples: ["Ombrotrophic raised bogs in boreal and Patagonian regions"],
    relatedTopics: ["mosses-bryophytes", "wetlands", "decomposers"],
    visual: { kind: "soil-layers", caption: "Hyaline water-holding cells and peat layer accumulation" },
    sources: [SOURCES.gbif, SOURCES.kewScience, SOURCES.openstaxCh25],
  },
  {
    id: "species-wollemia-nobilis",
    title: "Wollemi Pine",
    category: "species",
    subcategory: "Conservation Icon",
    difficulty: "intermediate",
    shortDescription:
      "A Jurassic-lineage conifer rediscovered in 1994 inside a single secluded Australian canyon.",
    introduction:
      "Long known solely from ancient fossils, Wollemia nobilis astonished botanists when a small grove of fewer than 100 mature trees was discovered hidden inside a deep sandstone gorge west of Sydney in 1994.",
    speciesMeta: {
      scientificName: "Wollemia nobilis",
      commonName: "Wollemi pine",
      family: "Araucariaceae",
      nativeRange: "Wollemi National Park, New South Wales, Australia",
      growthForm: "Evergreen multi-stemmed conifer",
      conservationNote: "Critically Endangered in the wild; protected by ex-situ cultivation",
    },
    sections: [
      {
        heading: "Multi-Stemmed Resilience",
        content:
          "Sporting distinctive bubbly chocolate-brown bark and bright fern-like needle ranks, Wollemia coppices freely from its base—helping individuals survive rockfall and wildfire disturbances over centuries.",
      },
    ],
    keyFacts: [
      "Global botanical gardens cultivate Wollemi pines as living insurance against wild disease or megafires.",
      "Despite its common name, it belongs to the ancient Araucariaceae family rather than true pines (Pinaceae).",
    ],
    examples: ["Ex-situ metacollections curated at Kew and Australian botanic gardens"],
    relatedTopics: ["gymnosperms", "plant-biodiversity", "habitat-restoration"],
    visual: { kind: "species-plate", caption: "Araucariaceae needle ranking and multi-trunk coppicing base" },
    sources: [SOURCES.kewPowo, SOURCES.kewScience, SOURCES.gbif],
  },
  {
    id: "species-rafflesia-arnoldii",
    title: "Rafflesia (Corpse Flower)",
    category: "species",
    subcategory: "Holoparasitic Plant",
    difficulty: "advanced",
    shortDescription:
      "Producing the world's largest single flower while living almost wholly hidden inside host vines.",
    introduction:
      "Endemic to rainforests of Sumatra and Borneo, Rafflesia arnoldii lacks roots, stems, leaves, and chlorophyll entirely. It grows as filamentous cellular threads inside Tetrastigma woody vines, emerging only to unfurl a massive mottled red bloom.",
    speciesMeta: {
      scientificName: "Rafflesia arnoldii",
      commonName: "Corpse flower / Giant rafflesia",
      family: "Rafflesiaceae",
      nativeRange: "Sumatra & Borneo rainforests",
      growthForm: "Endophytic holoparasitic angiosperm",
      conservationNote: "Vulnerable/threatened due to rainforest fragmentation",
    },
    sections: [
      {
        heading: "Carrion-Mimic Pollination",
        content:
          "Measuring up to a meter across, the short-lived blossom releases volatile sulfur compounds mimicking decaying flesh—attracting carrion flies that transfer pollen between separate male and female blooms.",
      },
    ],
    keyFacts: [
      "Obtains 100% of its water and photosynthetic sugars by parasitizing its host Tetrastigma vine.",
      "Buds may take many months to mature before opening for only about 5–7 days.",
    ],
    examples: ["Lowland dipterocarp forest floors hosting Tetrastigma lianas"],
    relatedTopics: ["pollination", "angiosperms", "forests"],
    visual: { kind: "blossom", caption: "Five-lobed perianth diaphragm attracting fly pollinators" },
    sources: [SOURCES.kewPowo, SOURCES.kewScience, SOURCES.gbif],
  },
  {
    id: "species-zostera-marina",
    title: "Common Eelgrass",
    category: "species",
    subcategory: "Marine Angiosperm",
    difficulty: "intermediate",
    shortDescription:
      "An underwater flowering grass building nursery meadows and stabilizing coastal sediments.",
    introduction:
      "Far from being seaweed or algae, Zostera marina is a true flowering plant whose ancestors returned from land to shallow temperate oceans. Ribbon-like green blades anchor sandy seabeds using creeping horizontal rhizomes.",
    speciesMeta: {
      scientificName: "Zostera marina",
      commonName: "Common eelgrass",
      family: "Zosteraceae",
      nativeRange: "Temperate & subarctic North Atlantic and North Pacific coasts",
      growthForm: "Submerged marine perennial angiosperm",
      conservationNote: "Declining locally due to coastal turbidity; active restoration target",
    },
    sections: [
      {
        heading: "Underwater Pollination & Blue Carbon",
        content:
          "Eelgrass releases thread-like pollen carried by ocean currents to submerged stigmas. Dense meadows dampen wave energy, clarify turbid water, shelter juvenile fish, and bury organic sediment carbon.",
      },
    ],
    keyFacts: [
      "Restoring lost eelgrass beds is a major marine counterpart to terrestrial reforestation.",
      "Contains internal air spaces (lacunae) aiding buoyancy and oxygen transport to roots in anoxic mud.",
    ],
    examples: ["Estuarine sandbar meadows in the North Sea and Puget Sound"],
    relatedTopics: ["angiosperms", "habitat-restoration", "wetlands"],
    visual: { kind: "root-system", caption: "Submerged rhizomes anchoring coastal sediment beneath ribbon blades" },
    sources: [SOURCES.kewPowo, SOURCES.gbif, SOURCES.kewScience],
  },
  {
    id: "species-pinus-longaeva",
    title: "Great Basin Bristlecone Pine",
    category: "species",
    subcategory: "Long-Lived Conifer",
    difficulty: "introductory",
    shortDescription:
      "High-altitude survivor with dense resinous wood living past 4,800 years on windswept dolomitic ridges.",
    introduction:
      "Growing near timberline across cold, arid mountains of Nevada, Utah, and eastern California, Pinus longaeva exemplifies extreme longevity through ultra-slow growth, dense rot-resistant wood, and sectoral survival where narrow strips of living bark sustain single branches.",
    speciesMeta: {
      scientificName: "Pinus longaeva",
      commonName: "Great Basin bristlecone pine",
      family: "Pinaceae",
      nativeRange: "California, Nevada & Utah high mountain ranges, USA",
      growthForm: "Evergreen high-alpine conifer",
      conservationNote: "Least Concern; closely monitored under alpine warming",
    },
    sections: [
      {
        heading: "Dendrochronology & Climate Archives",
        content:
          "Because each millimeter-thin annual ring records seasonal moisture and warmth—and dead wood persists on dry ridges for millennia—bristlecone rings form continuous climate chronologies stretching back over 8,000 years.",
      },
    ],
    keyFacts: [
      "Oldest verified non-clonal bristlecone pine exceeds 4,800 years of age.",
      "Individually surviving needles stay green and photosynthetically active for up to several decades.",
    ],
    examples: ["Subalpine dolomite slopes in California's White Mountains"],
    relatedTopics: ["gymnosperms", "extreme-adaptations", "xylem-water-transport"],
    visual: { kind: "species-plate", caption: "Narrow annual growth rings and spiral-grained resinous bark" },
    sources: [SOURCES.kewPowo, SOURCES.gbif, SOURCES.usdaNrcs],
  },
];
