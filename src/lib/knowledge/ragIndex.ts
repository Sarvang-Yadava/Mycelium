import { ALL_TOPICS } from "@/content";
import { findCategoryForTopic } from "@/data/atlasCategories";
import { computeContentHash, loadSyncState } from "./ingestionPipeline";
import { mapTopicCategoryToKnowledge } from "./knowledgeCategories";
import type { KnowledgeChunk, RetrievedEvidenceItem } from "./types";

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "between", "by", "can", "do",
  "does", "for", "from", "how", "in", "into", "is", "it", "its", "of", "on",
  "or", "that", "the", "their", "them", "these", "this", "to", "what", "when",
  "where", "which", "why", "with", "about", "explain", "tell", "me", "please",
  "vs", "versus", "difference", "differ", "work", "works", "have", "has",
  "wild", "safe", "eat", "medicine", "precise", "exact", "really", "very",
  "kind", "type", "types", "thing", "things", "make", "makes",
]);

/** Focused botanical synonym / British-US spelling expansion so queries match reliably */
const SYNONYMS: Record<string, string[]> = {
  fertilisation: ["fertilization", "double", "zygote", "endosperm"],
  fertilization: ["fertilisation", "double", "zygote", "endosperm"],
  mycorrhiza: ["mycorrhizae", "mycorrhizal", "fungal", "hyphae", "symbiosis"],
  mycorrhizae: ["mycorrhiza", "mycorrhizal", "fungal", "hyphae", "symbiosis"],
  mangrove: ["mangroves", "rhizophora", "pneumatophore", "stilt", "intertidal", "saline"],
  mangroves: ["mangrove", "rhizophora", "pneumatophore", "stilt", "intertidal"],
  specialised: ["specialized", "aerial", "adaptation", "pneumatophores"],
  specialized: ["specialised", "aerial", "adaptation", "pneumatophores"],
  fern: ["ferns", "pteridophyte", "monilophyte", "spore", "sori", "prothallus", "frond"],
  ferns: ["fern", "pteridophyte", "monilophyte", "spore", "sori", "prothallus"],
  reproduce: ["reproduction", "spore", "pollination", "gametophyte", "sporophyte"],
  xylem: ["tracheid", "vessel", "cohesion", "tension", "transpiration", "water"],
  pollen: ["microspore", "gametophyte", "sporopollenin", "ovule", "pollination"],
  microspore: ["pollen", "meiosis", "microsporangium", "haploid", "gametophyte"],
  photosynthesis: ["chlorophyll", "chloroplast", "calvin", "thylakoid", "light", "stroma"],
  gymnosperm: ["gymnosperms", "conifer", "ginkgo", "naked", "cone", "seed"],
  gymnosperms: ["gymnosperm", "conifer", "ginkgo", "naked", "cone", "seed"],
  angiosperm: ["angiosperms", "flower", "flowering", "fruit", "ovary", "enclosed"],
  angiosperms: ["angiosperm", "flower", "flowering", "fruit", "ovary", "enclosed"],
  soil: ["horizon", "humus", "topsoil", "erosion", "aggregate", "loam", "root"],
};

function lightStem(word: string): string {
  const lower = word.toLowerCase();
  if (lower.startsWith("mycorrhiz")) return "mycorrhiz";
  if (lower.startsWith("fertilis") || lower.startsWith("fertiliz")) return "fertiliz";
  if (lower.startsWith("specialis") || lower.startsWith("specializ")) return "specializ";
  if (lower.length <= 4) return lower;
  return lower
    .replace(/(ies)$/i, "y")
    .replace(/(ing|tion|sation|zation|ae)$/i, "")
    .replace(/(es|s)$/i, "");
}

export function tokenize(text: string): string[] {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));

  return base.map((w) => lightStem(w));
}

function expandQueryTokens(question: string): { rawTerms: string[]; expandedTerms: string[] } {
  const cleaned = question
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));

  const set = new Set<string>();
  const rawSet = new Set<string>();

  for (const w of cleaned) {
    rawSet.add(lightStem(w));
    set.add(lightStem(w));
    const syns = SYNONYMS[w];
    if (syns) {
      for (const s of syns) set.add(lightStem(s));
    }
  }

  return { rawTerms: Array.from(rawSet), expandedTerms: Array.from(set) };
}

/** Build live chunks straight from MYCELIUM's existing 59 Atlas entries (zero duplicate database) */
export function buildAtlasChunks(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [];
  for (const topic of ALL_TOPICS) {
    const catMeta = findCategoryForTopic(topic.id);
    const primarySource = topic.sources[0];
    const sectionText = topic.sections
      .map((s) => `${s.heading}: ${s.content}`)
      .join(" ");
    const combinedText = [
      topic.title,
      topic.shortDescription,
      topic.introduction,
      sectionText,
      topic.keyFacts.length > 0 ? `Key facts: ${topic.keyFacts.join(" ")}` : "",
      topic.speciesMeta
        ? `Scientific name: ${topic.speciesMeta.scientificName}. Family: ${topic.speciesMeta.family}. Native range: ${topic.speciesMeta.nativeRange}.`
        : "",
    ]
      .filter(Boolean)
      .join(" ");

    chunks.push({
      chunkId: `atlas-${topic.id}`,
      sourceId: "mycelium-atlas",
      sourceName: primarySource ? `MYCELIUM Atlas · ${primarySource.name}` : "MYCELIUM Botanical Atlas",
      sourceTitle: topic.title,
      originalUrl: primarySource?.url ?? "#atlas",
      text: combinedText.slice(0, 1400),
      scientificCategory: mapTopicCategoryToKnowledge(topic.category, topic.id),
      plantGroups: topic.speciesMeta
        ? [topic.speciesMeta.family, topic.speciesMeta.scientificName]
        : [topic.category],
      atlasIds: [topic.id, ...topic.relatedTopics.slice(0, 3)],
      publicationDate: "2026-12-26",
      retrievedAt: "2026-12-26T13:45:00.000Z",
      licenseInfo: "MYCELIUM internal botanical monograph backed by cited institutional references.",
      provenance: "atlas",
      contentHash: computeContentHash(`atlas|${topic.id}|${topic.introduction}`),
      visualHref: catMeta?.chapterHref,
      visualLabel: catMeta?.chapterLabel,
    });
  }
  return chunks;
}

export function getAllIndexedChunks(): KnowledgeChunk[] {
  const atlas = buildAtlasChunks();
  const external = loadSyncState().chunks;
  return [...atlas, ...external];
}

interface SparseVector {
  weights: Map<string, number>;
  norm: number;
}

function buildTfVector(terms: string[], idf: Map<string, number>): SparseVector {
  const counts = new Map<string, number>();
  for (const t of terms) counts.set(t, (counts.get(t) ?? 0) + 1);
  const weights = new Map<string, number>();
  let sq = 0;
  for (const [term, tf] of counts.entries()) {
    const w = (1 + Math.log(tf)) * (idf.get(term) ?? 1);
    weights.set(term, w);
    sq += w * w;
  }
  return { weights, norm: Math.sqrt(sq) || 1 };
}

function cosineSimilarity(a: SparseVector, b: SparseVector): number {
  let dot = 0;
  for (const [k, wa] of a.weights.entries()) {
    const wb = b.weights.get(k);
    if (wb !== undefined) dot += wa * wb;
  }
  return dot / (a.norm * b.norm);
}

/**
 * Hybrid BM25 + TF-IDF Cosine Vector Retrieval across Atlas + External chunks.
 * Returns ranked evidence plus strict relevance diagnostics so off-topic
 * questions are cleanly flagged as insufficient evidence.
 */
export function retrieveHybridEvidence(
  question: string,
  topK = 8
): {
  items: RetrievedEvidenceItem[];
  atlasHits: RetrievedEvidenceItem[];
  externalHits: RetrievedEvidenceItem[];
  rawMatchesFound: number;
  rawTermCount: number;
  bestRawCoverage: number;
} {
  const chunks = getAllIndexedChunks();
  const { rawTerms, expandedTerms } = expandQueryTokens(question);

  if (rawTerms.length === 0) {
    return {
      items: [],
      atlasHits: [],
      externalHits: [],
      rawMatchesFound: 0,
      rawTermCount: 0,
      bestRawCoverage: 0,
    };
  }

  // Document token index & DF statistics
  const docTokens = chunks.map((c) =>
    tokenize(`${c.sourceTitle} ${c.sourceTitle} ${c.plantGroups.join(" ")} ${c.text}`)
  );
  const N = chunks.length;
  const avgLen =
    docTokens.reduce((acc, t) => acc + t.length, 0) / Math.max(1, N);
  const df = new Map<string, number>();
  for (const toks of docTokens) {
    for (const uniqueTerm of new Set(toks)) {
      df.set(uniqueTerm, (df.get(uniqueTerm) ?? 0) + 1);
    }
  }
  const idf = new Map<string, number>();
  for (const [term, count] of df.entries()) {
    idf.set(term, Math.log(1 + (N - count + 0.5) / (count + 0.5)));
  }

  const queryVec = buildTfVector(expandedTerms, idf);
  const rawTermSet = new Set(rawTerms);
  const k1 = 1.4;
  const b = 0.72;

  const scored: RetrievedEvidenceItem[] = [];
  let rawMatchesFound = 0;
  let bestRawCoverage = 0;

  for (let i = 0; i < chunks.length; i++) {
    const toks = docTokens[i];
    const tf = new Map<string, number>();
    for (const t of toks) tf.set(t, (tf.get(t) ?? 0) + 1);

    let bm25 = 0;
    const matchedTerms: string[] = [];
    let rawHits = 0;

    for (const term of expandedTerms) {
      const f = tf.get(term) ?? 0;
      if (f === 0) continue;
      matchedTerms.push(term);
      if (rawTermSet.has(term)) rawHits++;
      const termIdf = idf.get(term) ?? 0.5;
      const denom = f + k1 * (1 - b + (b * toks.length) / Math.max(1, avgLen));
      bm25 += termIdf * ((f * (k1 + 1)) / denom);
    }

    if (matchedTerms.length === 0 || rawHits === 0) continue;
    rawMatchesFound++;
    const coverage = rawHits / Math.max(1, rawTerms.length);
    if (coverage > bestRawCoverage) bestRawCoverage = coverage;

    const docVec = buildTfVector(toks, idf);
    const vecSim = cosineSimilarity(queryVec, docVec);

    // Exact title boost makes canonical lookups ("What is photosynthesis?", "xylem") razor sharp
    const titleLower = chunks[i].sourceTitle.toLowerCase();
    let titleBoost = 0;
    for (const rt of rawTerms) {
      if (titleLower.includes(rt)) titleBoost += 2.2;
    }

    // Gentle diversity bonus for curated external chunks so Kew/OpenStax/FAO always surface alongside Atlas
    const extBoost = chunks[i].provenance === "external" ? 1.15 : 0;
    const score = bm25 + vecSim * 8.5 + titleBoost + extBoost;

    scored.push({
      chunk: chunks[i],
      score,
      bm25Score: Number(bm25.toFixed(3)),
      vectorScore: Number(vecSim.toFixed(3)),
      matchedTerms,
    });
  }

  scored.sort((a, b) => b.score - a.score);

  const atlasHits = scored.filter((s) => s.chunk.provenance === "atlas").slice(0, 4);
  const externalHits = scored.filter((s) => s.chunk.provenance === "external").slice(0, 4);

  // Interleave top external + Atlas hits so every grounded answer carries both when available
  const combined: RetrievedEvidenceItem[] = [];
  const seen = new Set<string>();
  const pushUnique = (it: RetrievedEvidenceItem) => {
    if (!seen.has(it.chunk.chunkId)) {
      seen.add(it.chunk.chunkId);
      combined.push(it);
    }
  };
  for (let i = 0; i < 4; i++) {
    if (externalHits[i]) pushUnique(externalHits[i]);
    if (atlasHits[i]) pushUnique(atlasHits[i]);
  }

  return {
    items: combined.slice(0, topK),
    atlasHits,
    externalHits,
    rawMatchesFound,
    rawTermCount: rawTerms.length,
    bestRawCoverage,
  };
}
