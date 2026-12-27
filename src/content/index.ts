import type { BotanicalTopic, TopicCategory } from "./schema";
import { TOPIC_CATEGORIES } from "./schema";
import { ANATOMY_TOPICS } from "./anatomy";
import { PHYSIOLOGY_TOPICS } from "./physiology";
import { REPRODUCTION_TOPICS } from "./reproduction";
import { DIVERSITY_TOPICS } from "./diversity";
import { FUNGI_SOIL_TOPICS } from "./fungi-soil";
import { ECOSYSTEMS_TOPICS } from "./ecosystems";
import { CONSERVATION_TOPICS } from "./conservation";
import { SPECIES_TOPICS } from "./species";

export * from "./schema";
export { SOURCES } from "./sources";

export const ALL_TOPICS: BotanicalTopic[] = [
  ...ANATOMY_TOPICS,
  ...PHYSIOLOGY_TOPICS,
  ...REPRODUCTION_TOPICS,
  ...DIVERSITY_TOPICS,
  ...FUNGI_SOIL_TOPICS,
  ...ECOSYSTEMS_TOPICS,
  ...CONSERVATION_TOPICS,
  ...SPECIES_TOPICS,
];

export const TOPICS_BY_ID: Record<string, BotanicalTopic> = Object.fromEntries(
  ALL_TOPICS.map((topic) => [topic.id, topic])
);

export const TOPICS_BY_CATEGORY: Record<TopicCategory, BotanicalTopic[]> = {
  anatomy: ANATOMY_TOPICS,
  physiology: PHYSIOLOGY_TOPICS,
  reproduction: REPRODUCTION_TOPICS,
  diversity: DIVERSITY_TOPICS,
  "fungi-soil": FUNGI_SOIL_TOPICS,
  ecosystems: ECOSYSTEMS_TOPICS,
  conservation: CONSERVATION_TOPICS,
  species: SPECIES_TOPICS,
};

export interface KnowledgePathway {
  id: string;
  title: string;
  description: string;
  topicIds: string[];
}

export const KNOWLEDGE_PATHWAYS: KnowledgePathway[] = [
  {
    id: "water-pathway",
    title: "From Soil Water to Canopy",
    description: "Follow hydraulic transport from root epidermis upward to transpiring leaves.",
    topicIds: ["roots", "root-systems", "xylem-water-transport", "transpiration", "leaves"],
  },
  {
    id: "light-pathway",
    title: "Capturing Solar Energy",
    description: "Follow photons from leaf stomata through thylakoids and the Calvin cycle into plant-wide sugars.",
    topicIds: [
      "stomata-guard-cells",
      "mesophyll-tissues",
      "light-dependent-reactions",
      "calvin-cycle",
      "limiting-factors",
      "phloem-translocation",
    ],
  },
  {
    id: "symbiosis-pathway",
    title: "The Subterranean Economy",
    description: "Trace fungal architecture, mineral exchange, and soil health.",
    topicIds: ["mycorrhizae", "fungal-hyphae", "decomposers", "nutrient-cycling", "soil-biodiversity"],
  },
  {
    id: "lineage-pathway",
    title: "Evolution of Land Plants",
    description: "From damp non-vascular mosses to flowering seagrass and alpine conifers.",
    topicIds: ["mosses-bryophytes", "ferns-pteridophytes", "gymnosperms", "angiosperms"],
  },
];

export function getTopicById(id: string): BotanicalTopic | undefined {
  return TOPICS_BY_ID[id];
}

export function getRelatedTopics(topicId: string): BotanicalTopic[] {
  const topic = TOPICS_BY_ID[topicId];
  if (!topic) return [];
  return topic.relatedTopics
    .map((relId) => TOPICS_BY_ID[relId])
    .filter((item): item is BotanicalTopic => Boolean(item));
}

export function getCategoryMeta(category: TopicCategory) {
  return TOPIC_CATEGORIES.find((c) => c.id === category);
}

export interface ValidationReport {
  valid: boolean;
  topicCount: number;
  categoryCounts: Record<TopicCategory, number>;
  errors: string[];
}

export function validateKnowledgeBase(): ValidationReport {
  const errors: string[] = [];
  const seenIds = new Set<string>();

  for (const topic of ALL_TOPICS) {
    if (seenIds.has(topic.id)) {
      errors.push(`Duplicate topic ID: "${topic.id}"`);
    }
    seenIds.add(topic.id);

    if (!topic.sources || topic.sources.length === 0) {
      errors.push(`Topic "${topic.id}" has no sources.`);
    } else {
      for (const src of topic.sources) {
        if (!/^https:\/\/.+/.test(src.url)) {
          errors.push(`Invalid source URL in "${topic.id}": "${src.url}"`);
        }
      }
    }

    if (topic.sections.length === 0) {
      errors.push(`Topic "${topic.id}" has no sections.`);
    }
  }

  for (const topic of ALL_TOPICS) {
    for (const relId of topic.relatedTopics) {
      if (!seenIds.has(relId)) {
        errors.push(`Broken relatedTopic reference: "${topic.id}" → "${relId}"`);
      }
      if (relId === topic.id) {
        errors.push(`Self-referencing relatedTopic in "${topic.id}"`);
      }
    }
  }

  for (const pathway of KNOWLEDGE_PATHWAYS) {
    for (const tid of pathway.topicIds) {
      if (!seenIds.has(tid)) {
        errors.push(`Broken pathway reference: "${pathway.id}" → "${tid}"`);
      }
    }
  }

  const categoryCounts = Object.fromEntries(
    TOPIC_CATEGORIES.map((c) => [c.id, TOPICS_BY_CATEGORY[c.id].length])
  ) as Record<TopicCategory, number>;

  return {
    valid: errors.length === 0,
    topicCount: ALL_TOPICS.length,
    categoryCounts,
    errors,
  };
}
