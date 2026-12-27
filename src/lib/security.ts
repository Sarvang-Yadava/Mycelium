import crypto from "node:crypto";
import { NextResponse } from "next/server";

interface Bucket {
  count: number;
  resetAt: number;
}

const MAX_TRACKED_IPS = 10_000;
const buckets = new Map<string, Bucket>();

/**
 * Extract best-effort client IP from standard proxy headers without crashing.
 */
export function getClientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first && first.length <= 64) return first;
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp && realIp.length <= 64) return realIp;
  const cfIp = req.headers.get("cf-connecting-ip")?.trim();
  if (cfIp && cfIp.length <= 64) return cfIp;
  return "local-client";
}

function pruneExpired(now: number) {
  if (buckets.size < MAX_TRACKED_IPS / 2) return;
  for (const [k, v] of buckets.entries()) {
    if (v.resetAt <= now) buckets.delete(k);
  }
  if (buckets.size >= MAX_TRACKED_IPS) {
    // Drop oldest insertion batch to guarantee bounded memory under spoofed-IP floods
    let dropped = 0;
    for (const k of buckets.keys()) {
      buckets.delete(k);
      if (++dropped >= 2000) break;
    }
  }
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSec: number;
}

/**
 * Bounded-memory sliding-window rate limiter keyed by route scope + client IP.
 */
export function checkRateLimit(
  req: Request,
  scope: string,
  maxRequests: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  pruneExpired(now);

  const key = `${scope}:${getClientIp(req)}`;
  const existing = buckets.get(key);

  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - 1),
      retryAfterSec: Math.ceil(windowMs / 1000),
    };
  }

  existing.count += 1;
  const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
  if (existing.count > maxRequests) {
    return { allowed: false, remaining: 0, retryAfterSec };
  }

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - existing.count),
    retryAfterSec,
  };
}

export function rateLimitResponse(result: RateLimitResult) {
  return NextResponse.json(
    {
      error: "Too many requests. Please slow down and try again shortly.",
      retryAfterSec: result.retryAfterSec,
    },
    {
      status: 429,
      headers: {
        "Retry-After": String(result.retryAfterSec),
        "X-RateLimit-Remaining": "0",
        "Cache-Control": "no-store",
      },
    }
  );
}

/**
 * Reject cross-site POST requests from third-party origins (CSRF / quota-drain protection).
 * Allows same-origin requests and direct server/curl requests without an Origin header.
 */
export function isAllowedOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!host) return false;
  try {
    const parsed = new URL(origin);
    return parsed.host === host;
  } catch {
    return false;
  }
}

export function forbiddenOriginResponse() {
  return NextResponse.json(
    { error: "Cross-origin request blocked." },
    { status: 403, headers: { "Cache-Control": "no-store" } }
  );
}

/**
 * Enforce Content-Length ceiling before reading potentially huge request bodies into RAM.
 */
export function exceedsContentLength(req: Request, maxBytes: number): boolean {
  const cl = req.headers.get("content-length");
  if (!cl) return false;
  const n = Number(cl);
  return Number.isFinite(n) && n > maxBytes;
}

/**
 * Strip ASCII control chars & null bytes and bound length safely.
 */
export function sanitizeText(input: unknown, maxLen: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}

/**
 * Escape SQL LIKE wildcards (%, _, \) so crafted queries like "%%%" cannot force full scans.
 */
export function escapeSqlLike(input: string): string {
  return input.replace(/[\\%_]/g, "\\$&");
}

/**
 * Strict safe public HTTPS URL validator blocking javascript:, data:, localhost, and private IPs (SSRF defense).
 */
export function isSafePublicHttpsUrl(rawUrl: string): boolean {
  try {
    const u = new URL(rawUrl);
    if (u.protocol !== "https:") return false;
    const h = u.hostname.toLowerCase();
    if (
      h === "localhost" ||
      h === "127.0.0.1" ||
      h === "::1" ||
      h === "0.0.0.0" ||
      h.endsWith(".local") ||
      /^10\./.test(h) ||
      /^192\.168\./.test(h) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(h) ||
      /^169\.254\./.test(h)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Verify genuine image magic bytes instead of trusting client-declared MIME type.
 */
export function matchesImageMagicBytes(buf: Buffer, mime: string): boolean {
  if (buf.length < 12) return false;
  if (mime === "image/jpeg") {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (mime === "image/png") {
    return (
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47 &&
      buf[4] === 0x0d &&
      buf[5] === 0x0a &&
      buf[6] === 0x1a &&
      buf[7] === 0x0a
    );
  }
  if (mime === "image/webp") {
    return (
      buf[0] === 0x52 &&
      buf[1] === 0x49 &&
      buf[2] === 0x46 &&
      buf[3] === 0x46 &&
      buf[8] === 0x57 &&
      buf[9] === 0x45 &&
      buf[10] === 0x42 &&
      buf[11] === 0x50
    );
  }
  return false;
}

/**
 * Constant-time secret comparison preventing timing attacks on admin endpoints.
 */
export function verifySecretHeader(req: Request, headerName: string, expected: string | undefined): boolean {
  if (!expected || expected.length < 8) return false;
  const provided = req.headers.get(headerName) ?? "";
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
