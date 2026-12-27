import type { TopicCategory } from "@/content/schema";

export type KnowledgeCategoryId =
  | "taxonomy"
  | "anatomy"
  | "physiology"
  | "photosynthesis"
  | "reproduction"
  | "evolution"
  | "ecology"
  | "soil-science"
  | "fungi-mycorrhiza"
  | "adaptations"
  | "conservation"
  | "biodiversity"
  | "plant-health";

export type SourceAccessMethod =
  | "official-api"
  | "unofficial-endpoint-wrapper"
  | "manual-import"
  | "open-dataset";

export type SourceType =
  | "taxonomic-database"
  | "open-textbook"
  | "intergovernmental-agency"
  | "biodiversity-network"
  | "research-institution"
  | "scientific-literature";

export interface KnowledgeSource {
  id: string;
  name: string;
  shortName: string;
  baseUrl: string;
  docsUrl: string;
  subjectCategories: KnowledgeCategoryId[];
  sourceType: SourceType;
  accessMethod: SourceAccessMethod;
  licenseNotes: string;
  apiNotes: string;
  lastSyncedAt: string | null;
  enabled: boolean;
  syncStatus: "ready" | "manual-only" | "disabled";
  primaryPurpose: string;
}

export interface KnowledgeChunk {
  chunkId: string;
  sourceId: string;
  sourceName: string;
  sourceTitle: string;
  originalUrl: string;
  text: string;
  scientificCategory: KnowledgeCategoryId;
  plantGroups: string[];
  atlasIds: string[];
  publicationDate: string | null;
  retrievedAt: string;
  licenseInfo: string;
  provenance: "atlas" | "external";
  contentHash: string;
  /** Optional chapter/visual jump target matching real MYCELIUM routes/anchors */
  visualHref?: string;
  visualLabel?: string;
}

export interface SyncLogEntry {
  sourceId: string;
  attemptedAt: string;
  status: "synced" | "skipped-manual" | "fallback-cache" | "failed";
  addedChunks: number;
  updatedChunks: number;
  duplicateChunks: number;
  note: string;
}

export type MycoAnswerMode = "quick" | "deep" | "visual" | "investigate";

export interface RetrievedEvidenceItem {
  chunk: KnowledgeChunk;
  score: number;
  bm25Score: number;
  vectorScore: number;
  matchedTerms: string[];
}

export interface CitationItem {
  id: string;
  sourceName: string;
  sourceId: string;
  articleTitle: string;
  originalUrl: string;
  excerpt: string;
  retrievedAt: string;
  provenance: "atlas" | "external" | "general-context";
  licenseInfo: string;
}

export interface ChapterJumpLink {
  label: string;
  href: string;
  description: string;
}

export interface AtlasLinkItem {
  id: string;
  title: string;
  category: TopicCategory;
  shortDescription: string;
}

export interface MycoAskResponse {
  question: string;
  mode: MycoAnswerMode;
  confidence: "high" | "moderate" | "low" | "insufficient";
  insufficientEvidence: boolean;
  safetyNotice?: string;
  evidenceStatusNote: string;
  engineMode: "grounded-synthesis" | "gemini-grounded";
  quickAnswer: string;
  deepDive: string;
  scientificFacts: string[];
  atlasLinks: AtlasLinkItem[];
  chapterLinks: ChapterJumpLink[];
  visualTarget: ChapterJumpLink | null;
  citations: CitationItem[];
  retrievedCount: number;
  disagreementOrNuance?: string;
  clarifyingQuestion?: string;
  /** Step-by-step guided discovery prompts returned in Investigation Mode */
  investigationSteps?: Array<{ step: string; title: string; prompt: string }>;
}
