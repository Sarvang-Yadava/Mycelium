import { NextResponse } from "next/server";
import { getWcvpStats, lookupWcvpTaxa } from "@/lib/knowledge/wcvpLookup";
import { checkRateLimit, rateLimitResponse, sanitizeText } from "@/lib/security";

export async function GET(req: Request) {
  const rl = checkRateLimit(req, "myco-wcvp", 60, 60_000);
  if (!rl.allowed) return rateLimitResponse(rl);

  const { searchParams } = new URL(req.url);
  const rawQ = sanitizeText(searchParams.get("q"), 80);
  // Allow only botanical name characters (prevents wildcard & control-char abuse)
  const q = rawQ.replace(/[^a-zA-Z0-9\s\-×.'()]/g, "").trim();

  if (!q) {
    return NextResponse.json(
      { stats: await getWcvpStats(), results: [] },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const limitRaw = Number(searchParams.get("limit") ?? "6");
  const limit = Number.isFinite(limitRaw) ? Math.min(20, Math.max(1, Math.floor(limitRaw))) : 6;
  const results = await lookupWcvpTaxa(q, limit);
  return NextResponse.json(
    {
      query: q,
      count: results.length,
      results,
      attribution:
        "The World Checklist of Vascular Plants (WCVP), Royal Botanic Gardens, Kew (2026-06-04), CC BY 3.0 — https://doi.org/10.34885/egs6-cp24",
    },
    {
      headers: {
        "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
        "X-RateLimit-Remaining": String(rl.remaining),
      },
    }
  );
}
