import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { INITIAL_EXTERNAL_CHUNKS } from "@/data/knowledge/externalChunks";
import { getSourceById, KNOWLEDGE_SOURCES } from "./sourceRegistry";
import type { KnowledgeCategoryId, KnowledgeChunk, SyncLogEntry } from "./types";

export interface SyncStateFile {
  updatedAt: string;
  sourceLastSynced: Record<string, string>;
  chunks: KnowledgeChunk[];
  logs: SyncLogEntry[];
}

const SYNC_STATE_PATH = path.join(process.cwd(), "src", "data", "knowledge", "syncState.json");

let memoryState: SyncStateFile | null = null;

export function computeContentHash(text: string): string {
  return `sha256-${crypto.createHash("sha256").update(text).digest("hex").slice(0, 16)}`;
}

/** Normalize whitespace, control chars, and common unicode punctuation without dropping scientific symbols */
export function cleanAndNormalize(raw: string): string {
  return raw
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, " ")
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Sentence-aware chunker preserving semantic continuity with mild overlap */
export function chunkText(raw: string, maxChars = 720, overlapChars = 120): string[] {
  const cleaned = cleanAndNormalize(raw);
  if (!cleaned) return [];
  if (cleaned.length <= maxChars) return [cleaned];

  const sentences = cleaned.split(/(?<=[.!?])\s+/);
  const chunks: string[] = [];
  let current = "";

  for (const s of sentences) {
    if (!current) {
      current = s;
    } else if ((current + " " + s).length <= maxChars) {
      current = `${current} ${s}`;
    } else {
      chunks.push(current);
      const tail = overlapChars > 0 ? current.slice(-overlapChars) : "";
      const boundary = tail.indexOf(" ");
      current = boundary >= 0 ? `${tail.slice(boundary + 1)} ${s}`.trim() : s;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

export function loadSyncState(): SyncStateFile {
  if (memoryState) return memoryState;

  try {
    if (fs.existsSync(SYNC_STATE_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(SYNC_STATE_PATH, "utf-8")) as SyncStateFile;
      if (Array.isArray(parsed.chunks) && parsed.chunks.length > 0) {
        memoryState = parsed;
        return parsed;
      }
    }
  } catch {
    // Fall back gracefully to seeded starter chunks if disk read fails
  }

  const seeded: SyncStateFile = {
    updatedAt: "2026-12-26T13:45:00.000Z",
    sourceLastSynced: Object.fromEntries(
      KNOWLEDGE_SOURCES.filter((s) => s.lastSyncedAt).map((s) => [s.id, s.lastSyncedAt!])
    ),
    chunks: INITIAL_EXTERNAL_CHUNKS,
    logs: [],
  };
  memoryState = seeded;
  return seeded;
}

function persistSyncState(state: SyncStateFile): void {
  memoryState = state;
  try {
    fs.mkdirSync(path.dirname(SYNC_STATE_PATH), { recursive: true });
    fs.writeFileSync(SYNC_STATE_PATH, JSON.stringify(state, null, 2), "utf-8");
  } catch {
    // Ignore write failures in read-only hosting environments; memory cache stays live
  }
}

export interface DedupeResult {
  merged: KnowledgeChunk[];
  added: number;
  updated: number;
  duplicates: number;
}

/** Deduplicate by chunkId + SHA-256 contentHash, detecting updates while preserving prior citations */
export function dedupeAndMergeChunks(
  existing: KnowledgeChunk[],
  incoming: KnowledgeChunk[]
): DedupeResult {
  const byId = new Map<string, KnowledgeChunk>();
  const hashSet = new Set<string>();
  for (const c of existing) {
    byId.set(c.chunkId, c);
    hashSet.add(c.contentHash);
  }

  let added = 0;
  let updated = 0;
  let duplicates = 0;

  for (const item of incoming) {
    const prev = byId.get(item.chunkId);
    if (prev && prev.contentHash === item.contentHash) {
      duplicates++;
      continue;
    }
    if (!prev && hashSet.has(item.contentHash)) {
      duplicates++;
      continue;
    }
    if (prev) {
      updated++;
    } else {
      added++;
    }
    byId.set(item.chunkId, item);
    hashSet.add(item.contentHash);
  }

  return {
    merged: Array.from(byId.values()),
    added,
    updated,
    duplicates,
  };
}

export interface ManualImportInput {
  sourceId: string;
  sourceTitle: string;
  originalUrl: string;
  rawText: string;
  scientificCategory: KnowledgeCategoryId;
  plantGroups?: string[];
  atlasIds?: string[];
  publicationDate?: string | null;
  licenseInfo?: string;
}

export function importManualDocument(input: ManualImportInput): {
  log: SyncLogEntry;
  state: SyncStateFile;
} {
  const state = loadSyncState();
  const now = new Date().toISOString();
  const src = getSourceById(input.sourceId);
  if (!src) {
    throw new Error(`Unknown source ID: ${input.sourceId}`);
  }
  const pieces = chunkText(input.rawText);
  const incoming: KnowledgeChunk[] = pieces.map((piece, idx) => ({
    chunkId: `manual-${input.sourceId}-${computeContentHash(input.sourceTitle + ":" + idx)}`,
    sourceId: src.id,
    sourceName: src.name,
    sourceTitle: cleanAndNormalize(input.sourceTitle),
    originalUrl: input.originalUrl,
    text: piece,
    scientificCategory: input.scientificCategory,
    plantGroups: input.plantGroups ?? [],
    atlasIds: input.atlasIds ?? [],
    publicationDate: input.publicationDate ?? null,
    retrievedAt: now,
    licenseInfo: input.licenseInfo ?? src.licenseNotes,
    provenance: "external",
    contentHash: computeContentHash(`${src.id}|${input.sourceTitle}|${piece}`),
  }));

  const merged = dedupeAndMergeChunks(state.chunks, incoming);
  const log: SyncLogEntry = {
    sourceId: src.id,
    attemptedAt: now,
    status: "synced",
    addedChunks: merged.added,
    updatedChunks: merged.updated,
    duplicateChunks: merged.duplicates,
    note: `Manual permitted import normalized into ${pieces.length} chunk(s).`,
  };

  const next: SyncStateFile = {
    updatedAt: now,
    sourceLastSynced: { ...state.sourceLastSynced, [src.id]: now },
    chunks: merged.merged,
    logs: [log, ...state.logs].slice(0, 30),
  };
  persistSyncState(next);
  return { log, state: next };
}

interface PowoSearchResult {
  accepted?: boolean;
  name?: string;
  family?: string;
  author?: string;
  fqId?: string;
  url?: string;
  images?: unknown[];
}

/**
 * Controlled manual synchronization across enabled sources.
 * Never aggressively crawls websites:
 * - Kew POWO: performs one polite rate-respectful taxon lookup with graceful cache fallback
 * - OpenStax Biology 2e & FAO Soils Portal: respects licensing / manual-import policy
 */
export async function syncEnabledSources(taxonQuery = "Rhizophora"): Promise<{
  logs: SyncLogEntry[];
  state: SyncStateFile;
}> {
  const state = loadSyncState();
  const now = new Date().toISOString();
  const enabled = KNOWLEDGE_SOURCES.filter((s) => s.enabled);
  const logs: SyncLogEntry[] = [];
  let workingChunks = [...state.chunks];
  const nextSynced = { ...state.sourceLastSynced };

  for (const src of enabled) {
    if (src.id === "kew-powo") {
      try {
        const safeQ = encodeURIComponent(taxonQuery.trim().slice(0, 60) || "Rhizophora");
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 4500);
        const res = await fetch(`https://powo.science.kew.org/api/v2/search?q=${safeQ}`, {
          signal: controller.signal,
          headers: {
            Accept: "application/json",
            "User-Agent": "MYCELIUM-Educational-Botanical-Atlas/1.0",
          },
          cache: "no-store",
        });
        clearTimeout(timer);

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = (await res.json()) as { results?: PowoSearchResult[] };
        const results = (data.results ?? []).filter((r) => r.name).slice(0, 3);
        if (results.length === 0) {
          logs.push({
            sourceId: src.id,
            attemptedAt: now,
            status: "fallback-cache",
            addedChunks: 0,
            updatedChunks: 0,
            duplicateChunks: 0,
            note: `POWO responded with 0 matches for "${taxonQuery}"; retained cached citations.`,
          });
          continue;
        }

        const incoming: KnowledgeChunk[] = results.map((r) => {
          const acceptedLabel = r.accepted === false ? "synonym/unaccepted name" : "accepted name";
          const url = r.url
            ? r.url.startsWith("http")
              ? r.url
              : `https://powo.science.kew.org${r.url}`
            : `https://powo.science.kew.org/results?q=${safeQ}`;
          const text = cleanAndNormalize(
            `${r.name}${r.author ? ` ${r.author}` : ""} (family ${r.family ?? "unknown"}) is recorded in Royal Botanic Gardens, Kew's Plants of the World Online (WCVP/POWO) as an ${acceptedLabel}. Taxonomic records retrieved via live check for query "${taxonQuery}".`
          );
          return {
            chunkId: `ext-kew-live-${computeContentHash(r.fqId ?? r.name ?? safeQ)}`,
            sourceId: src.id,
            sourceName: src.name,
            sourceTitle: `${r.name} — Kew POWO Taxonomic Record`,
            originalUrl: url,
            text,
            scientificCategory: "taxonomy",
            plantGroups: [r.family ?? "vascular-plants"],
            atlasIds: taxonQuery.toLowerCase().includes("rhizophora")
              ? ["mangrove-ecosystems"]
              : taxonQuery.toLowerCase().includes("ginkgo")
                ? ["species-ginkgo-biloba", "gymnosperms"]
                : [],
            publicationDate: null,
            retrievedAt: now,
            licenseInfo: src.licenseNotes,
            provenance: "external",
            contentHash: computeContentHash(`${src.id}|${r.name}|${text}`),
          };
        });

        const merged = dedupeAndMergeChunks(workingChunks, incoming);
        workingChunks = merged.merged;
        nextSynced[src.id] = now;
        logs.push({
          sourceId: src.id,
          attemptedAt: now,
          status: "synced",
          addedChunks: merged.added,
          updatedChunks: merged.updated,
          duplicateChunks: merged.duplicates,
          note: `Verified ${results.length} taxonomic record(s) from Kew POWO for "${taxonQuery}".`,
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Network unavailable";
        logs.push({
          sourceId: src.id,
          attemptedAt: now,
          status: "fallback-cache",
          addedChunks: 0,
          updatedChunks: 0,
          duplicateChunks: 0,
          note: `Live Kew POWO lookup unavailable (${msg}); preserved previously indexed citations safely.`,
        });
      }
      continue;
    }

    // Respect licensing/manual-import policies for OpenStax & FAO Soils Portal
    logs.push({
      sourceId: src.id,
      attemptedAt: now,
      status: "skipped-manual",
      addedChunks: 0,
      updatedChunks: 0,
      duplicateChunks: 0,
      note: `${src.shortName} uses ${src.accessMethod} per licensing/API docs; preserved ${workingChunks.filter((c) => c.sourceId === src.id).length} curated chunk(s).`,
    });
  }

  const nextState: SyncStateFile = {
    updatedAt: now,
    sourceLastSynced: nextSynced,
    chunks: workingChunks,
    logs: [...logs, ...state.logs].slice(0, 30),
  };
  persistSyncState(nextState);

  return { logs, state: nextState };
}
