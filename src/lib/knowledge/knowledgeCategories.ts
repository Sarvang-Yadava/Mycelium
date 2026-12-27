import type { TopicCategory } from "@/content/schema";
import type { KnowledgeCategoryId } from "./types";

export interface KnowledgeCategoryMeta {
  id: KnowledgeCategoryId;
  code: string;
  label: string;
  /** Mapped onto existing MYCELIUM TopicCategory — zero duplicate taxonomy */
  atlasTopicCategories: TopicCategory[];
  /** Mapped onto existing Atlas Array IDs (ATLAS_CATEGORIES) */
  atlasArrayIds: string[];
  defaultChapterHref: string;
  defaultChapterLabel: string;
}

/**
 * 13 scientific knowledge categories (A–M) mapped directly onto MYCELIUM's
 * existing src/content/ TopicCategory and src/data/atlasCategories.ts index.
 */
export const KNOWLEDGE_CATEGORIES: KnowledgeCategoryMeta[] = [
  {
    id: "taxonomy",
    code: "A",
    label: "Plant Taxonomy",
    atlasTopicCategories: ["species", "diversity"],
    atlasArrayIds: ["diversity", "seeds", "flowers"],
    defaultChapterHref: "#atlas",
    defaultChapterLabel: "07 · Botanical Atlas",
  },
  {
    id: "anatomy",
    code: "B",
    label: "Plant Anatomy",
    atlasTopicCategories: ["anatomy"],
    atlasArrayIds: ["anatomy", "vascular"],
    defaultChapterHref: "#prologue",
    defaultChapterLabel: "00 · Herbarium Plate",
  },
  {
    id: "physiology",
    code: "C",
    label: "Plant Physiology",
    atlasTopicCategories: ["physiology"],
    atlasArrayIds: ["vascular", "photosynthesis"],
    defaultChapterHref: "#leaf-lab",
    defaultChapterLabel: "03 · Living Leaf Lab",
  },
  {
    id: "photosynthesis",
    code: "D",
    label: "Photosynthesis",
    atlasTopicCategories: ["physiology"],
    atlasArrayIds: ["photosynthesis"],
    defaultChapterHref: "#leaf-lab",
    defaultChapterLabel: "03 · Living Leaf Lab",
  },
  {
    id: "reproduction",
    code: "E",
    label: "Plant Reproduction",
    atlasTopicCategories: ["reproduction"],
    atlasArrayIds: ["flowers", "seeds", "spores"],
    defaultChapterHref: "/evolution",
    defaultChapterLabel: "06 · The Green Timeline",
  },
  {
    id: "evolution",
    code: "F",
    label: "Plant Evolution",
    atlasTopicCategories: ["diversity"],
    atlasArrayIds: ["origins", "land", "vascular", "spores", "seeds", "flowers"],
    defaultChapterHref: "/evolution",
    defaultChapterLabel: "06 · The Green Timeline",
  },
  {
    id: "ecology",
    code: "G",
    label: "Plant Ecology",
    atlasTopicCategories: ["ecosystems"],
    atlasArrayIds: ["ecosystems"],
    defaultChapterHref: "/ecosystem",
    defaultChapterLabel: "05 · Living Ecosystem Simulator",
  },
  {
    id: "soil-science",
    code: "H",
    label: "Soil Science",
    atlasTopicCategories: ["fungi-soil"],
    atlasArrayIds: ["soil"],
    defaultChapterHref: "#stratigraphy",
    defaultChapterLabel: "02 · Soil Laboratory",
  },
  {
    id: "fungi-mycorrhiza",
    code: "I",
    label: "Fungi & Mycorrhiza",
    atlasTopicCategories: ["fungi-soil"],
    atlasArrayIds: ["soil", "land"],
    defaultChapterHref: "#root-network",
    defaultChapterLabel: "01 · Underground Root Explorer",
  },
  {
    id: "adaptations",
    code: "J",
    label: "Plant Adaptations",
    atlasTopicCategories: ["diversity", "ecosystems"],
    atlasArrayIds: ["adaptations"],
    defaultChapterHref: "#survival-lab",
    defaultChapterLabel: "04 · Plant Survival Lab",
  },
  {
    id: "conservation",
    code: "K",
    label: "Plant Conservation",
    atlasTopicCategories: ["conservation"],
    atlasArrayIds: ["ecosystems"],
    defaultChapterHref: "/ecosystem",
    defaultChapterLabel: "05 · Ecosystem Restoration",
  },
  {
    id: "biodiversity",
    code: "L",
    label: "Biodiversity",
    atlasTopicCategories: ["diversity", "conservation", "species"],
    atlasArrayIds: ["diversity", "ecosystems"],
    defaultChapterHref: "/evolution",
    defaultChapterLabel: "06 · Living Green World",
  },
  {
    id: "plant-health",
    code: "M",
    label: "Plant Diseases & Health",
    atlasTopicCategories: ["physiology", "fungi-soil", "conservation"],
    atlasArrayIds: ["soil", "adaptations"],
    defaultChapterHref: "#stratigraphy",
    defaultChapterLabel: "02 · Soil Health & Roots",
  },
];

export function mapTopicCategoryToKnowledge(cat: TopicCategory, topicId = ""): KnowledgeCategoryId {
  if (topicId.includes("photo") || topicId.includes("calvin") || topicId.includes("light-dependent") || topicId.includes("limiting")) {
    return "photosynthesis";
  }
  if (topicId.includes("mycorrh") || topicId.includes("fungal") || topicId.includes("hyphae")) {
    return "fungi-mycorrhiza";
  }
  if (topicId.includes("soil") || topicId.includes("horizon") || topicId.includes("erosion") || topicId.includes("nutrient")) {
    return "soil-science";
  }
  if (topicId.includes("adapt") || topicId.includes("mangrove") || topicId.includes("desert") || topicId.includes("tundra") || topicId.includes("cam")) {
    return "adaptations";
  }
  switch (cat) {
    case "anatomy": return "anatomy";
    case "physiology": return "physiology";
    case "reproduction": return "reproduction";
    case "diversity": return "evolution";
    case "fungi-soil": return "soil-science";
    case "ecosystems": return "ecology";
    case "conservation": return "conservation";
    case "species": return "taxonomy";
  }
}

export function getKnowledgeCategoryMeta(id: KnowledgeCategoryId) {
  return KNOWLEDGE_CATEGORIES.find((c) => c.id === id) ?? KNOWLEDGE_CATEGORIES[0];
}
