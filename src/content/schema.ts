export type TopicCategory =
  | "anatomy"
  | "physiology"
  | "reproduction"
  | "diversity"
  | "fungi-soil"
  | "ecosystems"
  | "conservation"
  | "species";

export type DifficultyLevel = "introductory" | "intermediate" | "advanced";

export type SourceType =
  | "textbook"
  | "database"
  | "agency"
  | "research-institution"
  | "peer-reviewed";

export interface ScientificTermDef {
  term: string;
  definition: string;
}

export interface TopicSection {
  heading: string;
  content: string;
  illustration?: string;
  terminology?: ScientificTermDef[];
}

export interface TopicSource {
  name: string;
  url: string;
  type: SourceType;
  reference: string;
}

export interface TopicVisual {
  kind:
    | "root-system"
    | "vascular"
    | "leaf-cross"
    | "blossom"
    | "hyphae"
    | "canopy"
    | "soil-layers"
    | "species-plate";
  caption: string;
}

export interface SpeciesMeta {
  scientificName: string;
  commonName: string;
  family: string;
  nativeRange: string;
  growthForm: string;
  conservationNote: string;
}

export interface BotanicalTopic {
  id: string;
  title: string;
  category: TopicCategory;
  subcategory: string;
  difficulty: DifficultyLevel;
  shortDescription: string;
  introduction: string;
  sections: TopicSection[];
  keyFacts: string[];
  examples: string[];
  relatedTopics: string[];
  visual: TopicVisual;
  sources: TopicSource[];
  evidenceNote?: string;
  speciesMeta?: SpeciesMeta;
}

export interface CategoryMeta {
  id: TopicCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export const TOPIC_CATEGORIES: CategoryMeta[] = [
  {
    id: "anatomy",
    label: "Plant Anatomy",
    shortLabel: "Anatomy",
    description: "Structural organs and cellular tissues connecting light capture to anchorage.",
  },
  {
    id: "physiology",
    label: "Plant Physiology",
    shortLabel: "Physiology",
    description: "Photosynthesis, vascular fluid mechanics, gas exchange, and chemical signaling.",
  },
  {
    id: "reproduction",
    label: "Reproduction",
    shortLabel: "Reproduction",
    description: "Pollination, fertilization, seed architecture, dormancy, and dispersal.",
  },
  {
    id: "diversity",
    label: "Plant Diversity",
    shortLabel: "Diversity",
    description: "Major terrestrial lineages from bryophytes and ferns to angiosperms and specialists.",
  },
  {
    id: "fungi-soil",
    label: "Fungi & Soil",
    shortLabel: "Fungi & Soil",
    description: "Mycorrhizal exchange, hyphal architecture, decomposition, and soil food webs.",
  },
  {
    id: "ecosystems",
    label: "Ecosystems",
    shortLabel: "Ecosystems",
    description: "How plant communities structure biomes, hydrology, and ecological succession.",
  },
  {
    id: "conservation",
    label: "Conservation",
    shortLabel: "Conservation",
    description: "Biodiversity stewardship, native restoration, reforestation, and invasive threats.",
  },
  {
    id: "species",
    label: "Species Profiles",
    shortLabel: "Species",
    description: "Ten remarkable botanical lineages documented with accepted taxonomic references.",
  },
];
