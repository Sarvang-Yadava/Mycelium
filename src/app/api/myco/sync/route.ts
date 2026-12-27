import { NextResponse } from "next/server";
import {
  importManualDocument,
  syncEnabledSources,
  type ManualImportInput,
} from "@/lib/knowledge/ingestionPipeline";

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      taxonQuery?: string;
      manualImport?: ManualImportInput;
    };

    if (body.manualImport) {
      const { sourceId, sourceTitle, originalUrl, rawText, scientificCategory } = body.manualImport;
      if (!sourceId || !sourceTitle || !originalUrl || !rawText || !scientificCategory) {
        return NextResponse.json(
          { error: "Missing required fields for manual document import." },
          { status: 400 }
        );
      }
      if (!/^https:\/\/.+/.test(originalUrl)) {
        return NextResponse.json(
          { error: "originalUrl must start with https://." },
          { status: 400 }
        );
      }
      const result = importManualDocument(body.manualImport);
      return NextResponse.json({
        status: "imported",
        log: result.log,
        externalChunkCount: result.state.chunks.length,
        updatedAt: result.state.updatedAt,
      });
    }

    const result = await syncEnabledSources(body.taxonQuery ?? "Rhizophora");
    return NextResponse.json({
      status: "completed",
      logs: result.logs,
      externalChunkCount: result.state.chunks.length,
      updatedAt: result.state.updatedAt,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Sync failed." },
      { status: 500 }
    );
  }
}
