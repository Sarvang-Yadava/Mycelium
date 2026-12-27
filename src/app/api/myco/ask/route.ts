import { NextResponse } from "next/server";
import { answerMycoQuestion } from "@/lib/knowledge/mycoAnswerEngine";
import type { MycoAnswerMode } from "@/lib/knowledge/types";
import {
  checkRateLimit,
  exceedsContentLength,
  forbiddenOriginResponse,
  isAllowedOrigin,
  rateLimitResponse,
  sanitizeText,
} from "@/lib/security";

export async function POST(req: Request) {
  if (!isAllowedOrigin(req)) return forbiddenOriginResponse();
  const rl = checkRateLimit(req, "myco-ask", 18, 60_000);
  if (!rl.allowed) return rateLimitResponse(rl);
  if (exceedsContentLength(req, 4_096)) {
    return NextResponse.json({ error: "Request body too large." }, { status: 413 });
  }

  try {
    const body = (await req.json()) as {
      question?: unknown;
      mode?: unknown;
    };
    const question = sanitizeText(body.question, 400);
    const mode: MycoAnswerMode =
      body.mode === "deep" || body.mode === "visual" || body.mode === "investigate"
        ? body.mode
        : "quick";

    const response = await answerMycoQuestion(question, mode);
    return NextResponse.json(response, {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
        "X-RateLimit-Remaining": String(rl.remaining),
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process botanical question right now." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }
}
