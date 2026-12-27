import { NextResponse } from "next/server";
import {
  importManualDocument,
  syncEnabledSources,
  type ManualImportInput,
} from "@/lib/knowledge/ingestionPipeline";
import {
  checkRateLimit,
  exceedsContentLength,
  forbiddenOriginResponse,
  isAllowedOrigin,
  isSafePublicHttpsUrl,
  rateLimitResponse,
  sanitizeText,
  verifySecretHeader,
} from "@/lib/security";

export async function POST(req: Request) {
  if (!isAllowedOrigin(req)) return forbiddenOriginResponse();
  const rl = checkRateLimit(req, "myco-sync", 3, 5 * 60_000);
  if (!rl.allowed) return rateLimitResponse(rl);
  if (exceedsContentLength(req, 32_768)) {
    return NextResponse.json({ error: "Payload too large." }, { status: 413 });
  }

  try {
    const body = (await req.json().catch(() => ({}))) as {
      taxonQuery?: unknown;
      manualImport?: ManualImportInput;
    };

    if (body.manualImport) {
      // Mutating imports require an explicit server secret (constant-time comparison)
      if (!verifySecretHeader(req, "x-myco-sync-secret", process.env.MYCO_SYNC_SECRET)) {
        return NextResponse.json(
          { error: "Unauthorized manual import. Configure MYCO_SYNC_SECRET on the server." },
          { status: 401, headers: { "Cache-Control": "no-store" } }
        );
      }

      const sourceId = sanitizeText(body.manualImport.sourceId, 64);
      const sourceTitle = sanitizeText(body.manualImport.sourceTitle, 180);
      const originalUrl = sanitizeText(body.manualImport.originalUrl, 500);
      const rawText = sanitizeText(body.manualImport.rawText, 12_000);
      const scientificCategory = body.manualImport.scientificCategory;

      if (!sourceId || !sourceTitle || !originalUrl || !rawText || !scientificCategory) {
        return NextResponse.json(
          { error: "Missing required fields for manual document import." },
          { status: 400 }
        );
      }
      if (!isSafePublicHttpsUrl(originalUrl)) {
        return NextResponse.json(
          { error: "originalUrl must be a valid public https:// URL." },
          { status: 400 }
        );
      }
      const result = importManualDocument({
        ...body.manualImport,
        sourceId,
        sourceTitle,
        originalUrl,
        rawText,
      });
      return NextResponse.json(
        {
          status: "imported",
          log: result.log,
          externalChunkCount: result.state.chunks.length,
          updatedAt: result.state.updatedAt,
        },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    const safeTaxon = sanitizeText(body.taxonQuery, 60).replace(/[^a-zA-Z\s-]/g, "") || "Rhizophora";
    const result = await syncEnabledSources(safeTaxon);
    return NextResponse.json(
      {
        status: "completed",
        logs: result.logs,
        externalChunkCount: result.state.chunks.length,
        updatedAt: result.state.updatedAt,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { error: "Sync operation could not be completed." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
