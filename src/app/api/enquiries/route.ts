import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";
import { writeToUsSchema } from "@/lib/validation/forms";
import {
  checkRateLimit,
  generateRefCode,
  getClientIp,
  savePublicRecordToFirestore,
  sendResendEmail,
} from "@/lib/server/store-and-mail";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`enq:${ip}`, 6, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: `Too many requests. Please wait ${limit.retryAfterSec} seconds and try again.` },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = writeToUsSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  // Honeypot trap — silently pretend success without saving or emailing bots
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ ok: true, refCode: generateRefCode("PK"), saved: false, emailStatus: "not_configured" });
  }

  const refCode = generateRefCode("PK");
  const nowISO = new Date().toISOString();

  // 1. Save to Firestore FIRST
  const record = {
    refCode,
    name: parsed.data.name,
    phone: parsed.data.phone,
    email: parsed.data.email || "",
    className: parsed.data.className,
    subject: parsed.data.subject,
    message: parsed.data.message,
    consent: true,
    status: "New",
    emailStatus: "pending_retry",
    createdAt: nowISO,
    timezone: "Asia/Kolkata",
  };

  const dbResult = await savePublicRecordToFirestore("enquiries", refCode, record);

  // 2. Attempt email via Resend (never discard query if email fails)
  const emailBody = [
    `New Write to Us query (${refCode})`,
    `Name: ${parsed.data.name}`,
    `Phone: +91 ${parsed.data.phone}`,
    `Email: ${parsed.data.email || "Not provided"}`,
    `Class: ${parsed.data.className}`,
    `Subject: ${parsed.data.subject}`,
    "",
    "Message:",
    parsed.data.message,
    "",
    `Database saved: ${dbResult.saved ? "Yes" : `No (${dbResult.error})`}`,
  ].join("\n");

  const mailResult = await sendResendEmail({
    to: SITE_CONFIG.email,
    subject: `[${refCode}] New Query: ${parsed.data.subject} (${parsed.data.className})`,
    text: emailBody,
    replyTo: parsed.data.email || undefined,
  });

  // Return honest status (if DB rules aren't open yet AND Resend isn't configured, tell the user clearly!)
  return NextResponse.json({
    ok: true,
    refCode,
    saved: dbResult.saved,
    dbNote: dbResult.saved ? undefined : dbResult.error,
    emailStatus: mailResult.status,
    emailNote: mailResult.sent ? undefined : mailResult.error,
  });
}
