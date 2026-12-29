import { NextResponse } from "next/server";

/**
 * Protected Admin endpoint for viewing and exporting Admission Test bookings.
 * Full Admin Portal UI with Firebase Auth RBAC arrives in Phase 4.
 * Never returns student records without a matching ADMIN_API_SECRET bearer token.
 */
function escapeCsv(val: unknown): string {
  const s = String(val ?? "");
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export async function GET(req: Request) {
  const secret = process.env.ADMIN_API_SECRET;
  const authHeader = req.headers.get("authorization") ?? "";
  if (!secret || authHeader !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!projectId) {
    return NextResponse.json(
      { ok: false, error: "Firebase project ID not configured" },
      { status: 500 }
    );
  }

  // Note: Firestore REST reads on protected collections require Firebase Admin SDK /
  // OAuth access token configured in Phase 3/4.
  const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!serviceAccount) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "FIREBASE_SERVICE_ACCOUNT_JSON is not yet configured for server-side Admin reads/exports (planned for Phase 3/4).",
      },
      { status: 503 }
    );
  }

  const url = new URL(req.url);
  const format = url.searchParams.get("format");

  // Placeholder until Firebase Admin SDK package is initialized in Phase 3
  if (format === "csv") {
    const header = [
      "refCode",
      "fullName",
      "phone",
      "classGroup",
      "mode",
      "pincode",
      "testDate",
      "status",
      "createdAt",
    ]
      .map(escapeCsv)
      .join(",");
    return new NextResponse(`${header}\n`, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="admission-test-bookings.csv"',
      },
    });
  }

  return NextResponse.json({ ok: true, bookings: [] });
}
