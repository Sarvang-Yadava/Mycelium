import type { BotanicalTopic } from "../schema";
import { SOURCES } from "../sources";

export const CONSERVATION_TOPICS: BotanicalTopic[] = [
  {
    id: "plant-biodiversity",
    title: "Global Plant Biodiversity",
    category: "conservation",
    subcategory: "Diversity Metrics",
    difficulty: "introductory",
    shortDescription:
      "Genetic, species, and ecosystem variety stabilizing terrestrial resilience and human agriculture.",
    introduction:
      "Nearly 400,000 described vascular plant species form the biological foundation for terrestrial wildlife, medicines, textiles, and food security. Tracking where those species occur and which face extinction requires coordinated global repositories such as Kew POWO and GBIF.",
    sections: [
      {
        heading: "Three Levels of Diversity",
        content:
          "Conservationists measure genetic variation within populations (vital for drought and pathogen adaptation), species richness across regions, and functional ecosystem diversity spanning forests, wetlands, prairies, and coastal seagrasses.",
      },
    ],
    keyFacts: [
      "GBIF aggregates billions of standardized Darwin Core occurrence records from herbaria, museums, and field surveys.",
      "Crop wild relatives preserve resistance genes indispensable for adapting agriculture to warming climates.",
    ],
    examples: ["Tropical Andean biodiversity hotspots", "Kew's Millennium Seed Bank preserving wild plant diversity"],
    relatedTopics: ["angiosperms", "habitat-restoration", "invasive-species", "reforestation"],
    visual: { kind: "canopy", caption: "Nested diversity across genetics, species taxonomy, and biomes" },
    sources: [SOURCES.openstaxCh47, SOURCES.gbif, SOURCES.kewPowo, SOURCES.kewScience],
  },
  {
    id: "reforestation",
    title: "Reforestation & Ecological Tree Planting",
    category: "conservation",
    subcategory: "Climate & Habitat",
    difficulty: "introductory",
    shortDescription:
      "Why restoring diverse native tree communities outperforms monoculture plantations.",
    introduction:
      "Thoughtful reforestation rebuilds watershed buffering, wildlife corridors, and long-term carbon storage. Yet ecological science distinguishes carefully between true forest restoration and single-species timber plantations.",
    sections: [
      {
        heading: "Right Tree, Right Place, Right Soil",
        content:
          "Planting trees directly onto healthy native grasslands or peatlands can actually harm biodiversity and disturb deep soil carbon stocks. Successful reforestation prioritizes natural regeneration, native species mixtures, and healthy mycorrhizal soil inocula.",
      },
    ],
    keyFacts: [
      "Diverse native forests withstand pests, storms, and heatwaves far better than uniform monocultures.",
      "Protecting intact old-growth forests preserves carbon and biodiversity far faster than planting seedlings alone.",
    ],
    examples: ["Assisted natural regeneration along riparian buffers", "Mixed native hardwood recovery corridors"],
    relatedTopics: ["forests", "habitat-restoration", "ecological-succession", "soil-biodiversity"],
    visual: { kind: "canopy", caption: "Mixed-age native canopy recovery vs. single-species plantation" },
    sources: [SOURCES.openstaxCh47, SOURCES.kewScience, SOURCES.usdaNrcs],
  },
  {
    id: "habitat-restoration",
    title: "Habitat Restoration Ecology",
    category: "conservation",
    subcategory: "Applied Stewardship",
    difficulty: "intermediate",
    shortDescription:
      "Repairing degraded wetlands, prairies, soils, and coastlines back toward self-sustaining function.",
    introduction:
      "Restoration ecology applies succession theory, soil science, and native seed sourcing to revive damaged ecosystems—from re-wetting drained peat bogs to reseeding tallgrass prairies and replanting coastal eelgrass meadows.",
    sections: [
      {
        heading: "Rebuilding Below-Ground Foundations",
        content:
          "Lasting restoration begins below ground: alleviating soil compaction, re-establishing natural hydrology, keeping living roots active year-round, and reintroducing locally adapted native seed mixes that support native pollinators and soil microbes.",
      },
    ],
    keyFacts: [
      "NRCS soil health practices directly accelerate biological recovery across degraded agricultural margins.",
      "Re-wetting drained peatlands rapidly halts oxidative loss of centuries-old carbon reserves.",
    ],
    examples: ["Coastal Zostera marina meadow reseeding", "De-compaction and native prairie forb restoration"],
    relatedTopics: ["soil-biodiversity", "wetlands", "grasslands", "species-zostera-marina"],
    visual: { kind: "soil-layers", caption: "Re-establishing hydrology, living roots, and native seed banks" },
    sources: [SOURCES.openstaxCh47, SOURCES.usdaNrcs, SOURCES.kewScience],
  },
  {
    id: "invasive-species",
    title: "Invasive Plant Species",
    category: "conservation",
    subcategory: "Ecological Threats",
    difficulty: "intermediate",
    shortDescription:
      "Non-native flora that spread aggressively outside historical ranges, altering soil and displacing natives.",
    introduction:
      "Most introduced garden and crop plants never spread aggressively. However, a small subset escapes natural predators and diseases, outcompeting native flora for light, water, pollinators, and nutrients.",
    sections: [
      {
        heading: "Feedbacks with Soil & Fire",
        content:
          "Some invasive species directly reshape ecosystems: invasive annual grasses increase fuel continuity and wildfire frequency, while certain non-native mustards suppress soil mycorrhizal fungi required by native woodland tree seedlings.",
      },
    ],
    keyFacts: [
      "Global occurrence platforms such as GBIF help ecologists monitor invasion fronts and guide early response.",
      "Early detection and removal at low population density is vastly more effective than late-stage control.",
    ],
    examples: ["Garlic mustard (Alliaria petiolata) disrupting woodland fungi", "Cheatgrass altering western shrubland fire cycles"],
    relatedTopics: ["plant-biodiversity", "mycorrhizae", "habitat-restoration"],
    visual: { kind: "species-plate", caption: "Competitive exclusion across light, soil chemistry, and disturbance" },
    sources: [SOURCES.openstaxCh45, SOURCES.openstaxCh47, SOURCES.gbif],
  },
];
