import { NextResponse } from "next/server";
import { lookupWcvpTaxa } from "@/lib/knowledge/wcvpLookup";
import {
  checkRateLimit,
  exceedsContentLength,
  forbiddenOriginResponse,
  isAllowedOrigin,
  matchesImageMagicBytes,
  rateLimitResponse,
} from "@/lib/security";

export interface ImageInvestigationResult {
  supported: boolean;
  confirmedInfo: string[];
  visualObservations: string[];
  possibleMatches: Array<{
    suggestedName: string;
    confidence: "low" | "moderate";
    reasoning: string;
    wcvpVerified: boolean;
    wcvpStatus?: string;
    family?: string;
    powoUrl?: string;
  }>;
  missingInfo: string[];
  safetyNotice: string;
  uncertaintyStatement: string;
}

const MAX_BYTES = 4 * 1024 * 1024;
const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);

/**
 * REAL multimodal image-assisted plant investigation backed by server-side
 * Gemini 3.5 Flash Lite vision + verification against Kew's WCVP checklist.
 * Hardened with origin check, rate limiting, byte-size cap, and magic-byte validation.
 */
export async function POST(req: Request) {
  if (!isAllowedOrigin(req)) return forbiddenOriginResponse();
  const rl = checkRateLimit(req, "myco-image", 6, 60_000);
  if (!rl.allowed) return rateLimitResponse(rl);
  if (exceedsContentLength(req, MAX_BYTES + 256_000)) {
    return NextResponse.json(
      { error: "Please choose an image smaller than 4 MB." },
      { status: 413, headers: { "Cache-Control": "no-store" } }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        supported: false,
        error: "Image analysis requires GEMINI_API_KEY on the server.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const form = await req.formData();
    const file = form.get("image");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Please select a plant photograph." }, { status: 400 });
    }
    if (!ALLOWED_MIME.has(file.type)) {
      return NextResponse.json(
        { error: "Only JPEG, PNG, or WebP images are supported." },
        { status: 400 }
      );
    }
    if (file.size === 0 || file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Please choose an image smaller than 4 MB." },
        { status: 400 }
      );
    }

    const buf = Buffer.from(await file.arrayBuffer());
    // Verify genuine binary image magic bytes (never trust declared MIME type alone)
    if (!matchesImageMagicBytes(buf, file.type)) {
      return NextResponse.json(
        { error: "Invalid or corrupted image file header." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }
    const base64 = buf.toString("base64");

    const prompt = [
      "You are a careful botanical investigator analyzing a user-uploaded photograph.",
      "List ONLY observable morphological features clearly visible in the image (leaf shape, margin, venation, arrangement, flower/fruit presence, stem/habit).",
      "Propose at most 3 POSSIBLE candidate genera or species (never claim certainty).",
      "Explicitly list missing information needed for reliable identification (e.g., underside of leaf, flowers, fruit, native region, scale).",
      "If the image is NOT a plant or is too blurry, say so clearly and return empty possibleMatches.",
      "Return ONLY valid JSON with exact keys:",
      '{"visualObservations":["..."],"possibleMatches":[{"suggestedName":"Genus species or Genus","confidence":"low"|"moderate","reasoning":"..."}],"missingInfo":["..."],"uncertaintyStatement":"..."}',
    ].join("\n");

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 18000);
    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                { text: prompt },
                { inlineData: { mimeType: file.type, data: base64 } },
              ],
            },
          ],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.2,
          },
        }),
        cache: "no-store",
      }
    );
    clearTimeout(timer);

    if (!res.ok) {
      return NextResponse.json(
        { error: `Vision model returned HTTP ${res.status}. Try again in a moment.` },
        { status: 502 }
      );
    }

    const json = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const raw = json.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!raw) {
      return NextResponse.json(
        { error: "Vision analysis returned an empty response." },
        { status: 502 }
      );
    }

    const parsed = JSON.parse(raw) as {
      visualObservations?: string[];
      possibleMatches?: Array<{
        suggestedName: string;
        confidence?: "low" | "moderate";
        reasoning: string;
      }>;
      missingInfo?: string[];
      uncertaintyStatement?: string;
    };

    // Verify EVERY candidate name against Kew's official local 1.45M WCVP SQLite database!
    const confirmedInfo: string[] = [];
    const verifiedMatches = await Promise.all(
      (parsed.possibleMatches ?? []).slice(0, 3).map(async (m) => {
        const wcvpHit = (await lookupWcvpTaxa(m.suggestedName, 1))[0];
        if (wcvpHit) {
          confirmedInfo.push(
            `WCVP check: "${wcvpHit.taxonName}" is ${wcvpHit.taxonStatus} in family ${wcvpHit.family}${wcvpHit.acceptedName ? ` (accepted as ${wcvpHit.acceptedName})` : ""}.`
          );
        }
        return {
          suggestedName: m.suggestedName,
          confidence: (m.confidence === "moderate" ? "moderate" : "low") as "low" | "moderate",
          reasoning: m.reasoning,
          wcvpVerified: Boolean(wcvpHit),
          wcvpStatus: wcvpHit?.taxonStatus,
          family: wcvpHit?.family,
          powoUrl: wcvpHit?.powoUrl,
        };
      })
    );

    const payload: ImageInvestigationResult = {
      supported: true,
      confirmedInfo:
        confirmedInfo.length > 0
          ? confirmedInfo
          : ["No candidate names matched an exact WCVP checklist entry."],
      visualObservations: parsed.visualObservations ?? [],
      possibleMatches: verifiedMatches,
      missingInfo:
        parsed.missingInfo && parsed.missingInfo.length > 0
          ? parsed.missingInfo
          : ["Close-up of leaf venation/margin, flowers or fruit, and geographic location."],
      uncertaintyStatement:
        parsed.uncertaintyStatement ??
        "Single-photograph identification is inherently uncertain; treat candidates as starting hypotheses for botanical verification.",
      safetyNotice:
        "Safety boundary: Never consume, touch recklessly, or use a plant/fungus medicinally based on an AI photo investigation.",
    };

    return NextResponse.json(payload, {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
        "X-RateLimit-Remaining": String(rl.remaining),
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Image analysis failed. Please try again with a clear plant photo." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
