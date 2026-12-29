import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";
import { registrationFullSchema } from "@/lib/validation/forms";
import {
  checkRateLimit,
  generateRefCode,
  getClientIp,
  savePublicRecordToFirestore,
  sendResendEmail,
} from "@/lib/server/store-and-mail";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`reg:${ip}`, 5, 10 * 60 * 1000);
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

  const parsed = registrationFullSchema.safeParse(body);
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

  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ ok: true, refCode: generateRefCode("PKR"), saved: false, emailStatus: "not_configured" });
  }

  const refCode = generateRefCode("PKR");
  const nowISO = new Date().toISOString();

  const record = {
    refCode,
    studentName: parsed.data.studentName,
    dob: parsed.data.dob,
    className: parsed.data.className,
    subjects: parsed.data.subjects,
    school: parsed.data.school,
    mode: parsed.data.mode,
    parentName: parsed.data.parentName,
    parentPhone: parsed.data.parentPhone,
    parentEmail: parsed.data.parentEmail || "",
    address: parsed.data.address,
    parentalConsent: true,
    consentRecordedAt: nowISO,
    status: "pending",
    createdAt: nowISO,
    timezone: "Asia/Kolkata",
  };

  const dbResult = await savePublicRecordToFirestore("registrations", refCode, record);

  // Admin notification email
  const adminMail = await sendResendEmail({
    to: SITE_CONFIG.email,
    subject: `[${refCode}] New Student Registration (${parsed.data.className}, ${parsed.data.mode})`,
    text: [
      `New student registration pending approval: ${refCode}`,
      `Student: ${parsed.data.studentName} (DOB: ${parsed.data.dob})`,
      `Class: ${parsed.data.className}`,
      `Subjects: ${parsed.data.subjects.join(", ")}`,
      `School: ${parsed.data.school}`,
      `Mode: ${parsed.data.mode}`,
      `Parent: ${parsed.data.parentName} · +91 ${parsed.data.parentPhone}`,
      `Email: ${parsed.data.parentEmail || "Not provided"}`,
      `Address: ${parsed.data.address}`,
      `Parental consent recorded: ${nowISO}`,
      `Database saved: ${dbResult.saved ? "Yes" : `No (${dbResult.error})`}`,
    ].join("\n"),
    replyTo: parsed.data.parentEmail || undefined,
  });

  // Optional parent confirmation email if email given
  let parentMailStatus: string | undefined;
  if (parsed.data.parentEmail) {
    const pm = await sendResendEmail({
      to: parsed.data.parentEmail,
      subject: `Registration received — ${SITE_CONFIG.name} (${refCode})`,
      text: [
        `Namaste ${parsed.data.parentName},`,
        "",
        `We have received the registration request for ${parsed.data.studentName} (${parsed.data.className}).`,
        `Reference Number: ${refCode}`,
        `Status: Pending approval`,
        "",
        `For any urgent questions, call ${SITE_CONFIG.phonePrimary} or WhatsApp ${SITE_CONFIG.phoneWhatsApp}.`,
        "",
        `Regards,`,
        `${SITE_CONFIG.contactPerson}`,
        `${SITE_CONFIG.name}`,
      ].join("\n"),
    });
    parentMailStatus = pm.status;
  }

  return NextResponse.json({
    ok: true,
    refCode,
    saved: dbResult.saved,
    dbNote: dbResult.saved ? undefined : dbResult.error,
    emailStatus: adminMail.status,
    parentMailStatus,
  });
}
