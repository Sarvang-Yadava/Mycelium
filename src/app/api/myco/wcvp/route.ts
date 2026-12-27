import { NextResponse } from "next/server";
import { getWcvpStats, lookupWcvpTaxa } from "@/lib/knowledge/wcvpLookup";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim() ?? "";

  if (!q) {
    return NextResponse.json({ stats: await getWcvpStats(), results: [] });
  }

  const limitRaw = Number(searchParams.get("limit") ?? "6");
  const limit = Number.isFinite(limitRaw) ? Math.min(20, Math.max(1, limitRaw)) : 6;
  const results = await lookupWcvpTaxa(q, limit);
  return NextResponse.json({
    query: q,
    count: results.length,
    results,
    attribution:
      "The World Checklist of Vascular Plants (WCVP), Royal Botanic Gardens, Kew (2026-06-04), CC BY 3.0 — https://doi.org/10.34885/egs6-cp24",
  });
}
