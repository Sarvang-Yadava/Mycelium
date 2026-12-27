import type { KnowledgeSource } from "./types";

/**
 * Central, maintainable registry of approved botanical knowledge sources.
 * Starts with the 3 complementary enabled sources:
 *   1. Kew POWO (Plant species & taxonomy)
 *   2. OpenStax Biology 2e (Biological explanations — summary/citation index honoring OpenStax LLM terms)
 *   3. FAO Soils Portal (Soil & plant-soil relationships)
 *
 * Remaining 4 sources are registered accurately with official documentation URLs
 * and access status so they can be opted in cleanly without scraping or bypassing restrictions.
 */
export const KNOWLEDGE_SOURCES: KnowledgeSource[] = [
  {
    id: "kew-powo",
    name: "Plants of the World Online (Kew · WCVP)",
    shortName: "Kew WCVP",
    baseUrl: "https://powo.science.kew.org/",
    docsUrl: "https://doi.org/10.34885/egs6-cp24",
    subjectCategories: ["taxonomy", "biodiversity", "conservation", "evolution"],
    sourceType: "taxonomic-database",
    accessMethod: "open-dataset",
    licenseNotes:
      "Official World Checklist of Vascular Plants (WCVP, 2026-06-04), CC BY 3.0 Unported (https://creativecommons.org/licenses/by/3.0/). Cite: https://doi.org/10.34885/egs6-cp24 — Royal Botanic Gardens, Kew.",
    apiNotes:
      "Indexed locally into data/wcvp.sqlite using Node.js built-in SQLite (1.45M plant names + native/introduced distributions) for instant offline ~1ms lookup with exact Kew POWO taxon links.",
    lastSyncedAt: "2026-06-04T00:00:00.000Z",
    enabled: true,
    syncStatus: "ready",
    primaryPurpose: "1.45M vascular plant names, accepted status, families, synonyms, lifeforms & native ranges",
  },
  {
    id: "openstax-bio2e",
    name: "OpenStax Biology 2e",
    shortName: "OpenStax",
    baseUrl: "https://openstax.org/details/books/biology-2e",
    docsUrl: "https://github.com/openstax/osbooks-biology-bundle",
    subjectCategories: [
      "anatomy",
      "physiology",
      "photosynthesis",
      "reproduction",
      "evolution",
      "ecology",
      "adaptations",
      "fungi-mycorrhiza",
    ],
    sourceType: "open-textbook",
    accessMethod: "manual-import",
    licenseNotes:
      "Modern OpenStax editions note CC BY 4.0 / CC BY-NC-SA terms and explicitly state that bulk ingestion into generative AI/LLM training requires prior written permission. This index stores concise original reference summaries and direct canonical section links only — no scraped textbook prose.",
    apiNotes:
      "No public reading REST API; XML source exists on GitHub (osbooks-biology-bundle). Maintained via manual curated import and section URL verification.",
    lastSyncedAt: "2026-12-26T13:45:00.000Z",
    enabled: true,
    syncStatus: "manual-only",
    primaryPurpose: "Biological explanations across photosynthesis, transport, reproduction, and evolution",
  },
  {
    id: "fao-soils",
    name: "FAO Soils Portal",
    shortName: "FAO Soils",
    baseUrl: "https://www.fao.org/soils-portal/en/",
    docsUrl: "https://www.fao.org/soils-portal/en/",
    subjectCategories: [
      "soil-science",
      "fungi-mycorrhiza",
      "ecology",
      "adaptations",
      "conservation",
      "plant-health",
    ],
    sourceType: "intergovernmental-agency",
    accessMethod: "manual-import",
    licenseNotes:
      "FAO open datasets generally use CC BY 4.0 or CC BY-NC-SA 3.0 IGO; attribute Food and Agriculture Organization of the United Nations (FAO). Check third-party national map layers separately.",
    apiNotes:
      "Core Soils Portal serves educational docs and GIS/WMS layers (GLOSIS) rather than a single text REST API. Indexed via manual curated educational imports with exact portal references.",
    lastSyncedAt: "2026-12-26T13:45:00.000Z",
    enabled: true,
    syncStatus: "manual-only",
    primaryPurpose: "Soil health, horizons, organic carbon, erosion, and plant-soil relationships",
  },
  {
    id: "world-flora-online",
    name: "World Flora Online",
    shortName: "WFO",
    baseUrl: "https://www.worldfloraonline.org/",
    docsUrl: "https://github.com/worldflora/wfo-plant-list",
    subjectCategories: ["taxonomy", "biodiversity", "conservation"],
    sourceType: "taxonomic-database",
    accessMethod: "official-api",
    licenseNotes: "Global taxonomic backbone; attribute WFO Plant List snapshot version used.",
    apiNotes: "WFO Plant List GraphQL / API portal at list.worldfloraonline.org (ready to enable after initial 3-source milestone).",
    lastSyncedAt: null,
    enabled: false,
    syncStatus: "disabled",
    primaryPurpose: "Global accepted flora checklist and synonym resolution",
  },
  {
    id: "gbif",
    name: "GBIF — Global Biodiversity Information Facility",
    shortName: "GBIF",
    baseUrl: "https://www.gbif.org/",
    docsUrl: "https://techdocs.gbif.org/en/openapi/",
    subjectCategories: ["biodiversity", "taxonomy", "ecology", "conservation"],
    sourceType: "biodiversity-network",
    accessMethod: "official-api",
    licenseNotes: "Darwin Core occurrence records; respect per-dataset CC0/CC BY/CC BY-NC licenses and cite download DOIs.",
    apiNotes: "Official documented REST OpenAPI at https://api.gbif.org/v1/.",
    lastSyncedAt: null,
    enabled: false,
    syncStatus: "disabled",
    primaryPurpose: "Species occurrence records and biodiversity distribution",
  },
  {
    id: "kew-science",
    name: "Royal Botanic Gardens, Kew — Science",
    shortName: "Kew Science",
    baseUrl: "https://www.kew.org/science",
    docsUrl: "https://www.kew.org/science",
    subjectCategories: ["conservation", "evolution", "biodiversity", "fungi-mycorrhiza"],
    sourceType: "research-institution",
    accessMethod: "manual-import",
    licenseNotes: "Research syntheses and Millennium Seed Bank reports; attribute Royal Botanic Gardens, Kew.",
    apiNotes: "No unified public prose API; add peer-reviewed summaries via manual import.",
    lastSyncedAt: null,
    enabled: false,
    syncStatus: "disabled",
    primaryPurpose: "Botanical research, seed conservation, and fungal biodiversity reports",
  },
  {
    id: "ncbi",
    name: "NCBI — National Center for Biotechnology Information",
    shortName: "NCBI",
    baseUrl: "https://www.ncbi.nlm.nih.gov/",
    docsUrl: "https://www.ncbi.nlm.nih.gov/books/NBK25501/",
    subjectCategories: ["physiology", "evolution", "taxonomy", "plant-health", "fungi-mycorrhiza"],
    sourceType: "scientific-literature",
    accessMethod: "official-api",
    licenseNotes: "Public U.S. government portal; observe NCBI E-utilities rate limits (3 req/s without key) and cite individual PubMed/PMC papers.",
    apiNotes: "Official Entrez E-utilities API at https://eutils.ncbi.nlm.nih.gov/entrez/eutils/.",
    lastSyncedAt: null,
    enabled: false,
    syncStatus: "disabled",
    primaryPurpose: "Peer-reviewed literature metadata and taxonomic identifiers",
  },
];

export function getSourceById(id: string): KnowledgeSource | undefined {
  return KNOWLEDGE_SOURCES.find((s) => s.id === id);
}

export function getEnabledSources(): KnowledgeSource[] {
  return KNOWLEDGE_SOURCES.filter((s) => s.enabled);
}
