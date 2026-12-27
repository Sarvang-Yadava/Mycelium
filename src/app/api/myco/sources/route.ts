import { NextResponse } from "next/server";
import { ALL_TOPICS } from "@/content";
import { loadSyncState } from "@/lib/knowledge/ingestionPipeline";
import { KNOWLEDGE_CATEGORIES } from "@/lib/knowledge/knowledgeCategories";
import { KNOWLEDGE_SOURCES } from "@/lib/knowledge/sourceRegistry";
import { getWcvpStats } from "@/lib/knowledge/wcvpLookup";
import { checkRateLimit, rateLimitResponse } from "@/lib/security";

export async function GET(req: Request) {
  const rl = checkRateLimit(req, "myco-sources", 45, 60_000);
  if (!rl.allowed) return rateLimitResponse(rl);

  const state = loadSyncState();
  const wcvp = await getWcvpStats();
  const countsBySource: Record<string, number> = {
    "mycelium-atlas": ALL_TOPICS.length,
  };
  for (const c of state.chunks) {
    countsBySource[c.sourceId] = (countsBySource[c.sourceId] ?? 0) + 1;
  }
  if (wcvp.available) {
    countsBySource["kew-powo"] = (countsBySource["kew-powo"] ?? 0) + wcvp.totalNames;
  }

  const sources = KNOWLEDGE_SOURCES.map((s) => ({
    ...s,
    lastSyncedAt: state.sourceLastSynced[s.id] ?? s.lastSyncedAt,
    chunkCount: countsBySource[s.id] ?? 0,
  }));

  return NextResponse.json({
    updatedAt: state.updatedAt,
    atlasTopicCount: ALL_TOPICS.length,
    externalChunkCount: state.chunks.length,
    wcvpStats: wcvp,
    categories: KNOWLEDGE_CATEGORIES,
    sources,
    recentLogs: state.logs.slice(0, 8),
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
    geminiModel: process.env.GEMINI_API_KEY ? "gemini-3.5-flash-lite" : null,
  });
}
