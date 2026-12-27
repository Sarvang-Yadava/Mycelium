import type { BotanicalTopic } from "../schema";
import { SOURCES } from "../sources";

export const DIVERSITY_TOPICS: BotanicalTopic[] = [
  {
    id: "mosses-bryophytes",
    title: "Mosses & Bryophytes",
    category: "diversity",
    subcategory: "Non-Vascular Plants",
    difficulty: "introductory",
    shortDescription:
      "Ancient, rootless land plants thriving in damp cushions that anchor thin soils and store vast water.",
    introduction:
      "Bryophytes (mosses, liverworts, and hornworts) represent the earliest surviving lineages of terrestrial plants. Lacking true lignin-reinforced xylem and roots, they remain compact and absorb moisture directly across thin leaf-like structures.",
    sections: [
      {
        heading: "Gametophyte-Dominant Life Cycle",
        content:
          "Unlike ferns, pines, or flowering plants, the familiar green cushion of moss is the haploid gametophyte. Flagellated sperm swim through thin films of rain or dew to reach eggs, producing a smaller dependent sporophyte stalk topped by a spore capsule.",
      },
    ],
    keyFacts: [
      "Peat mosses (Sphagnum) acidify bogs, slowing bacterial decay and storing huge global reserves of soil carbon.",
      "Moss rhizoids anchor cushions to rock or bark but do not function like vascular absorbing roots.",
    ],
    examples: ["Sphagnum peat bogs", "Woodland carpet mosses", "Desiccation-tolerant rock mosses"],
    relatedTopics: ["wetlands", "species-sphagnum-magellanicum", "ferns-pteridophytes"],
    visual: { kind: "canopy", caption: "Moss gametophyte cushion bearing elevated spore capsules" },
    sources: [SOURCES.openstaxCh25],
  },
  {
    id: "ferns-pteridophytes",
    title: "Ferns & Seedless Vascular Plants",
    category: "diversity",
    subcategory: "Spore-Bearing Vascular",
    difficulty: "introductory",
    shortDescription:
      "Pioneers of true xylem, phloem, and branching fronds that still reproduce via dust-fine spores.",
    introduction:
      "Ferns combine fully developed vascular systems—capable of growing from tiny cliff crevices to towering tropical tree ferns—with an ancient reproductive cycle relying on wind-borne spores rather than seeds or flowers.",
    sections: [
      {
        heading: "Circinate Vernation & Sori",
        content:
          "Young fern fronds uncoil slowly from tight spirals known as fiddleheads (circinate vernation), protecting delicate growing tips. Undersides of mature fertile pinnae hold clusters of spore-producing sporangia called sori.",
      },
    ],
    keyFacts: [
      "Fern ancestors dominated Carboniferous swamps whose compressed remains formed extensive coal deposits.",
      "A single mature woodland fern can release millions of microscopic spores per season.",
    ],
    examples: ["Dryopteris expansa (spreading wood fern)", "Cyathea tropical tree ferns", "Epiphytic polypody ferns"],
    relatedTopics: ["species-dryopteris-expansa", "mosses-bryophytes", "gymnosperms"],
    visual: { kind: "species-plate", caption: "Unfurling fiddlehead, pinnate frond, and sori cluster" },
    sources: [SOURCES.openstaxCh25, SOURCES.kewPowo],
  },
  {
    id: "gymnosperms",
    title: "Gymnosperms & Naked Seeds",
    category: "diversity",
    subcategory: "Cone-Bearing Plants",
    difficulty: "intermediate",
    shortDescription:
      "Conifers, cycads, ginkgo, and gnetophytes bearing exposed seeds on protective woody cone scales.",
    introduction:
      "Emerging more than 300 million years ago, gymnosperms revolutionized terrestrial ecosystems by coupling woody tracheid trunks with wind-carried pollen and nutrient-bearing seeds freed from liquid water fertilization.",
    sections: [
      {
        heading: "Resilience in Cold & Dry Climates",
        content:
          "Thick-cuticled conifer needles, narrow embolism-resistant tracheids, and antifreeze cellular sugars allow boreal spruces, pines, and firs to dominate high latitudes and alpine treelines where broadleaved trees struggle.",
      },
    ],
    keyFacts: [
      "The oldest known individual non-clonal trees and tallest living trees on Earth are both gymnosperms.",
      "Ginkgo biloba is the sole surviving species of an entire evolutionary lineage dating back over 200 million years.",
    ],
    examples: ["Coast redwood", "Bristlecone pine", "Wollemi pine", "Ginkgo biloba"],
    relatedTopics: ["species-sequoia-sempervirens", "species-pinus-longaeva", "species-ginkgo-biloba", "species-wollemia-nobilis"],
    visual: { kind: "canopy", caption: "Woody ovulate cone scale exposing developing gymnosperm seed" },
    sources: [SOURCES.openstaxCh26, SOURCES.kewPowo],
  },
  {
    id: "angiosperms",
    title: "Angiosperms (Flowering Plants)",
    category: "diversity",
    subcategory: "Enclosed-Seed Plants",
    difficulty: "introductory",
    shortDescription:
      "Earth's most diverse plant lineage, encompassing over 300,000 species from grasses to canopy oaks.",
    introduction:
      "Angiosperms account for roughly 90% of living land plant species. Their rapid diversification alongside insect pollinators, birds, and mammals reshaped terrestrial habitats from tropical rainforests to prairies and seagrass meadows.",
    sections: [
      {
        heading: "Monocots & Eudicots",
        content:
          "Major angiosperm clades include monocots (one embryonic cotyledon, parallel leaf veins, scattered vascular bundles—grasses, orchids, palms) and eudicots (two cotyledons, netted veins, ringed vascular bundles—oaks, roses, legumes).",
      },
    ],
    keyFacts: [
      "Seagrasses such as Zostera marina are flowering angiosperms that re-adapted completely to shallow ocean floors.",
      "Virtually all human staple food crops—grains, legumes, fruits, vegetables—are angiosperms.",
    ],
    examples: ["Prairie grasses", "Tropical orchids", "Broadleaved temperate oaks", "Marine eelgrass"],
    relatedTopics: ["flowers-fruits-seeds", "pollination", "fertilization", "species-zostera-marina"],
    visual: { kind: "blossom", caption: "Comparative leaf venation and cotyledon count across angiosperms" },
    sources: [SOURCES.openstaxCh26, SOURCES.kewPowo],
  },
  {
    id: "carnivorous-plants",
    title: "Carnivorous Plants",
    category: "diversity",
    subcategory: "Nutrient Specialists",
    difficulty: "intermediate",
    shortDescription:
      "Photosynthetic plants supplementing scarce nitrogen and phosphorus by trapping and digesting insects.",
    introduction:
      "Carnivory evolved independently multiple times in sunlit yet chronically nutrient-poor acidic bogs, wet savannas, and quartz outcrops where conventional root foraging cannot supply enough nitrogen.",
    sections: [
      {
        heading: "Modified Leaves as Traps",
        content:
          "Every carnivorous trap is a modified leaf: snap traps in Venus flytraps, adhesive mucilage hairs in sundews, slippery pitfall pitchers in Nepenthes and Sarracenia, and vacuum bladders in aquatic Utricularia.",
      },
    ],
    keyFacts: [
      "Carnivorous plants still obtain their carbon energy primarily from sunlight via photosynthesis, not from digested prey.",
      "Fertilizing a carnivorous plant's soil heavily can damage its sensitive roots adapted to ultra-low mineral concentrations.",
    ],
    examples: ["Venus flytrap (Dionaea muscipula)", "Round-leaved sundew (Drosera rotundifolia)", "Tropical pitcher plants (Nepenthes)"],
    relatedTopics: ["species-dionaea-muscipula", "wetlands", "extreme-adaptations"],
    visual: { kind: "species-plate", caption: "Trigger hairs and modified trapping lamina morphology" },
    sources: [SOURCES.kewScience, SOURCES.kewPowo],
  },
  {
    id: "extreme-adaptations",
    title: "Extreme Morphological Adaptations",
    category: "diversity",
    subcategory: "Stress Physiology",
    difficulty: "intermediate",
    shortDescription:
      "Evolutionary innovations for surviving extreme aridity, salinity, thin alpine air, and deep shade.",
    introduction:
      "Plants cannot migrate away from heatwaves, salt spray, or freezing winds. Instead, natural selection sculpted remarkable anatomical and metabolic adaptations matching nearly every terrestrial niche on Earth.",
    sections: [
      {
        heading: "CAM & C4 Pathways",
        content:
          "In arid deserts, CAM plants open stomata solely during cool humid nights, banking CO₂ as organic acids until sunrise. Warm-climate C4 grasses spatially separate initial carbon capture from RuBisCO, curbing wasteful photorespiration.",
      },
    ],
    keyFacts: [
      "Mangroves tolerate tidal saltwater via root filtration membranes and salt-excreting leaf glands.",
      "Alpine cushion plants hug rocky ground tightly to trap thin boundary layers of solar-warmed air.",
    ],
    examples: ["Welwitschia fog-absorbing strap leaves", "Cactus photosynthetic succulent stems", "Coastal mangrove salt glands"],
    relatedTopics: ["deserts", "species-welwitschia-mirabilis", "photosynthesis", "transpiration"],
    visual: { kind: "leaf-cross", caption: "Night-time CO₂ storage inside succulent CAM leaf vacuoles" },
    sources: [SOURCES.openstaxCh8, SOURCES.openstaxCh30_4],
  },
];
