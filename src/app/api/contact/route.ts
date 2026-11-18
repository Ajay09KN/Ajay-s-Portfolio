import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { siteConfig } from "@/data/site";
import { isEmailConfigured, sendContactNotification } from "@/lib/email";
import { connectToDatabase, isMongoConfigured } from "@/lib/mongodb";
import { rateLimit } from "@/lib/rate-limit";
import { contactApiSchema, detectSpam, sanitizeText } from "@/lib/validations";
import { Contact } from "@/models/Contact";
import type { ContactFailure, ContactSuccess } from "@/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SUCCESS_MESSAGE = "YOUR MESSAGE HAS REACHED THE SPIDER NETWORK!";
const MAX_BODY_BYTES = 12_000;
const MIN_FILL_MS = 2_500; // humans need at least a couple of seconds to write a message
const MEM_LIMIT = { limit: 5, windowMs: 10 * 60 * 1000 };
const DB_LIMIT = { limit: 5, windowMs: 10 * 60 * 1000 };

function fail(status: number, code: string, error: string, extra?: Partial<ContactFailure>, headers?: HeadersInit) {
  const body: ContactFailure = { ok: false, code, error, ...extra };
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function hashIp(ip: string): string {
  const salt = process.env.RATE_LIMIT_SALT || "ajayverse";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

/** Basic CSRF defence: browsers always send Origin on cross-site POSTs. */
function isAllowedOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // non-browser clients (curl) — still rate limited
  try {
    const originHost = new URL(origin).host;
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    if (host && originHost === host) return true;
    return originHost === new URL(siteConfig.url).host;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  // 1. Same-origin + content-type + size guards ───────────────────────────
  if (!isAllowedOrigin(req)) return fail(403, "FORBIDDEN_ORIGIN", "Request blocked.");

  if (!req.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return fail(415, "UNSUPPORTED_MEDIA_TYPE", "Please send JSON.");
  }

  // 2. Are we able to deliver or store anything at all? Be honest if not. ──
  const mongo = isMongoConfigured();
  const mail = isEmailConfigured();
  if (!mongo && !mail) {
    console.error(
      "[contact] Neither MONGODB_URI nor (RESEND_API_KEY + CONTACT_EMAIL) is configured — message NOT delivered. " +
        "Copy .env.example to .env.local and set at least one. See README.",
    );
    return fail(
      503,
      "NOT_CONFIGURED",
      "The contact service isn't set up yet, so your message was NOT sent. Please reach out via the links on this page instead.",
    );
  }

  // 3. In-memory rate limit (cheap first line of defence) ──────────────────
  const ip = getClientIp(req);
  const mem = rateLimit(`contact:${ip}`, MEM_LIMIT.limit, MEM_LIMIT.windowMs);
  if (!mem.ok) {
    return fail(429, "RATE_LIMITED", "Too many messages. Please wait a few minutes and try again.", undefined, {
      "Retry-After": String(mem.retryAfterSec),
    });
  }

  // 4. Read + parse body (bounded) ─────────────────────────────────────────
  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return fail(400, "BAD_REQUEST", "Could not read the request.");
  }
  if (raw.length > MAX_BODY_BYTES) return fail(413, "PAYLOAD_TOO_LARGE", "Your message is too long.");

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return fail(400, "INVALID_JSON", "Invalid request body.");
  }

  // 5. Server-side validation — never trust the frontend ───────────────────
  const parsed = contactApiSchema.safeParse(json);
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      (fieldErrors[key] ??= []).push(issue.message);
    }
    // A filled honeypot reads as a bot, not a typo.
    if (fieldErrors.website) return fail(400, "SPAM_DETECTED", "Your message was flagged as spam.");
    return fail(422, "VALIDATION_FAILED", "Please fix the highlighted fields.", { fieldErrors });
  }

  const data = parsed.data;

  // 6. Spam prevention ─────────────────────────────────────────────────────
  const elapsed = Date.now() - data.startedAt;
  if (elapsed < MIN_FILL_MS || elapsed < 0) {
    return fail(400, "TOO_FAST", "That was quick! Please take a moment to review your message and try again.");
  }

  const clean = {
    name: sanitizeText(data.name),
    email: sanitizeText(data.email).toLowerCase(),
    subject: sanitizeText(data.subject),
    message: sanitizeText(data.message, { multiline: true }),
  };

  // Sanitising can shorten input; re-check the minimums so empty strings never get through.
  if (clean.name.length < 2 || clean.subject.length < 3 || clean.message.length < 10) {
    return fail(422, "VALIDATION_FAILED", "Please fix the highlighted fields.");
  }

  const spamReason = detectSpam(clean);
  if (spamReason) return fail(400, "SPAM_DETECTED", spamReason);

  // 7. Persist + notify ────────────────────────────────────────────────────
  const ipHash = hashIp(ip);
  let stored = false;
  let emailed = false;

  if (mongo) {
    try {
      await connectToDatabase();

      // Persistent, cross-instance rate limit.
      const recent = await Contact.countDocuments({
        ipHash,
        createdAt: { $gte: new Date(Date.now() - DB_LIMIT.windowMs) },
      });
      if (recent >= DB_LIMIT.limit) {
        return fail(429, "RATE_LIMITED", "Too many messages. Please wait a few minutes and try again.", undefined, {
          "Retry-After": String(Math.ceil(DB_LIMIT.windowMs / 1000)),
        });
      }

      await Contact.create({
        ...clean,
        ipHash,
        userAgent: (req.headers.get("user-agent") ?? "").slice(0, 200),
      });
      stored = true;
    } catch (err) {
      // Full detail goes to server logs only; the browser gets a generic message.
      console.error("[contact] MongoDB write failed:", err instanceof Error ? err.message : err);
    }
  }

  if (mail) {
    emailed = (await sendContactNotification(clean)) === "sent";
  }

  if (!stored && !emailed) {
    return fail(502, "DELIVERY_FAILED", "Something went wrong on my side and your message was NOT delivered. Please try again shortly.");
  }

  const body: ContactSuccess = { ok: true, message: SUCCESS_MESSAGE, delivered: { stored, emailed } };
  return NextResponse.json(body, { status: 201, headers: { "Cache-Control": "no-store" } });
}

// Everything except POST is not allowed.
const methodNotAllowed = () =>
  NextResponse.json({ ok: false, code: "METHOD_NOT_ALLOWED", error: "Use POST." }, { status: 405, headers: { Allow: "POST" } });

export const GET = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;
