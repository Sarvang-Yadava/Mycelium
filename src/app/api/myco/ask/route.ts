import { NextResponse } from "next/server";
import { answerMycoQuestion } from "@/lib/knowledge/mycoAnswerEngine";
import type { MycoAnswerMode } from "@/lib/knowledge/types";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      question?: string;
      mode?: MycoAnswerMode;
    };
    const question = typeof body.question === "string" ? body.question : "";
    const mode: MycoAnswerMode =
      body.mode === "deep" || body.mode === "visual" || body.mode === "investigate"
        ? body.mode
        : "quick";

    const response = await answerMycoQuestion(question, mode);
    return NextResponse.json(response, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Unable to process botanical question right now." },
      { status: 400 }
    );
  }
}
