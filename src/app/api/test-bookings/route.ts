import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";
import { admissionTestSchema } from "@/lib/validation/forms";
import {
  checkRateLimit,
  computeBookingDedupeKey,
  generateRefCode,
  getClientIp,
  hasLocalBookingKey,
  rememberLocalBookingKey,
  savePublicRecordToFirestore,
  sendResendEmail,
} from "@/lib/server/store-and-mail";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`test:${ip}`, 8, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many requests. Please wait ${limit.retryAfterSec} seconds and try again.`,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = admissionTestSchema.safeParse(body);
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

  // Honeypot trap
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({
      ok: true,
      refCode: generateRefCode("PKT"),
      saved: false,
      emailStatus: "not_configured",
    });
  }

  const dedupeKey = computeBookingDedupeKey(parsed.data.fullName, parsed.data.phone);
  const refCode = generateRefCode("PKT");
  const nowISO = new Date().toISOString();

  // Check process-level duplicate lock first
  if (hasLocalBookingKey(dedupeKey)) {
    return NextResponse.json(
      {
        ok: false,
        duplicate: true,
        error:
          "A test booking already exists for this student name and mobile number. Please call +91 7011262841 or WhatsApp +91 8826539653 if you need to update your slot.",
      },
      { status: 409 }
    );
  }

  // 1. Acquire atomic duplicate lock in Firestore (`test_booking_keys/{dedupeKey}`)
  const lockResult = await savePublicRecordToFirestore("test_booking_keys", dedupeKey, {
    refCode,
    createdAt: nowISO,
  });

  if (lockResult.duplicate) {
    rememberLocalBookingKey(dedupeKey);
    return NextResponse.json(
      {
        ok: false,
        duplicate: true,
        error:
          "A test booking already exists for this student name and mobile number. Please call +91 7011262841 or WhatsApp +91 8826539653 if you need to update your slot.",
      },
      { status: 409 }
    );
  }

  // 2. Save booking record to Firestore
  const record = {
    refCode,
    fullName: parsed.data.fullName,
    phone: parsed.data.phone,
    classGroup: parsed.data.classGroup,
    mode: parsed.data.mode,
    pincode: parsed.data.pincode,
    testDate: parsed.data.testDate || "",
    consent: true,
    dedupeKey,
    status: "Booked",
    emailStatus: "pending_retry",
    createdAt: nowISO,
    timezone: "Asia/Kolkata",
  };

  const dbResult = await savePublicRecordToFirestore("test_bookings", refCode, record);
  // Record key in process memory so duplicate checks work reliably even before DB setup finishes
  rememberLocalBookingKey(dedupeKey);

  // 3. Send email notification to pankumar185@gmail.com (never discard booking if email fails)
  const emailBody = [
    `New Admission Test Booking (${refCode})`,
    `Student Name: ${parsed.data.fullName}`,
    `Mobile: +91 ${parsed.data.phone}`,
    `Class Group: ${parsed.data.classGroup}`,
    `Test Mode: ${parsed.data.mode}`,
    `Pincode: ${parsed.data.pincode}`,
    `Preferred Date: ${parsed.data.testDate || "To be confirmed by Pankaj Kumar"}`,
    `Parent Consent: Confirmed`,
    "",
    `Database saved: ${dbResult.saved ? "Yes" : `No (${dbResult.error})`}`,
  ].join("\n");

  const mailResult = await sendResendEmail({
    to: SITE_CONFIG.email,
    subject: `[${refCode}] Admission Test Booking: ${parsed.data.fullName} (${parsed.data.classGroup})`,
    text: emailBody,
  });

  return NextResponse.json({
    ok: true,
    refCode,
    saved: dbResult.saved,
    dbNote: dbResult.saved ? undefined : dbResult.error,
    emailStatus: mailResult.status,
    emailNote: mailResult.sent ? undefined : mailResult.error,
  });
}
