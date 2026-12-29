import crypto from "node:crypto";
import { Resend } from "resend";

const rateBucket = new Map<string, { count: number; resetAt: number }>();

/**
 * Basic sliding-window IP rate limiter for public form submissions.
 * Note: Per-instance memory limiter — supplement with Upstash/Firebase App Check
 * at high production scale in Phase 8.
 */
export function checkRateLimit(
  key: string,
  limit = 6,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = rateBucket.get(key);
  if (!entry || entry.resetAt <= now) {
    rateBucket.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (entry.count >= limit) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  entry.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function generateRefCode(prefix: "PK" | "PKR" | "PKT"): string {
  const d = new Date();
  const datePart = [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("");
  const rand = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `${prefix}-${datePart}-${rand}`;
}

/**
 * Deterministic SHA-256 key for duplicate booking checks (name + mobile) without exposing raw PII.
 */
export function computeBookingDedupeKey(fullName: string, phone: string): string {
  const normalizedName = fullName.trim().toLowerCase().replace(/\s+/g, " ");
  const normalizedPhone = phone.replace(/\D/g, "");
  return crypto
    .createHash("sha256")
    .update(`${normalizedName}|${normalizedPhone}`)
    .digest("hex")
    .slice(0, 32);
}

const localTestBookingKeys = new Set<string>();

export function hasLocalBookingKey(dedupeKey: string): boolean {
  return localTestBookingKeys.has(dedupeKey);
}

export function rememberLocalBookingKey(dedupeKey: string): void {
  localTestBookingKeys.add(dedupeKey);
}

export function getClientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "local";
}

function toFirestoreValue(v: unknown): Record<string, unknown> {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === "boolean") return { booleanValue: v };
  if (typeof v === "number") return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(toFirestoreValue) } };
  return { stringValue: String(v) };
}

/**
 * Attempts to persist a document into Firestore via REST API (project: prakash-kunj).
 * Requires Firestore rules permitting create on `enquiries` / `registrations` (see firestore.rules).
 */
export async function savePublicRecordToFirestore(
  collection: "enquiries" | "registrations" | "test_bookings" | "test_booking_keys",
  docId: string,
  payload: Record<string, unknown>
): Promise<{ saved: boolean; duplicate?: boolean; error?: string }> {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!projectId || !apiKey) {
    return { saved: false, error: "Firebase env not configured on server" };
  }

  const fields: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(payload)) {
    fields[k] = toFirestoreValue(v);
  }

  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId
  )}/databases/(default)/documents/${collection}?documentId=${encodeURIComponent(
    docId
  )}&key=${encodeURIComponent(apiKey)}`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fields }),
      cache: "no-store",
    });
    if (res.status === 409) {
      return { saved: false, duplicate: true, error: "Duplicate record already exists" };
    }
    if (!res.ok) {
      return { saved: false, error: `Firestore HTTP ${res.status}` };
    }
    return { saved: true };
  } catch (err) {
    return {
      saved: false,
      error: err instanceof Error ? err.message : "Network error saving to Firestore",
    };
  }
}

/**
 * Sends email via Resend ONLY when RESEND_API_KEY and a verified RESEND_FROM_EMAIL exist.
 * Fails gracefully without discarding the saved enquiry/registration.
 */
export async function sendResendEmail({
  to,
  subject,
  text,
  replyTo,
}: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}): Promise<{ sent: boolean; status: "sent" | "pending_retry" | "not_configured"; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return { sent: false, status: "not_configured", error: "Resend not configured" };
  }

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from,
      to,
      subject,
      text,
      ...(replyTo ? { replyTo } : {}),
    });
    if (result.error) {
      return { sent: false, status: "pending_retry", error: result.error.message };
    }
    return { sent: true, status: "sent" };
  } catch (err) {
    return {
      sent: false,
      status: "pending_retry",
      error: err instanceof Error ? err.message : "Resend delivery failed",
    };
  }
}
