import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Teacher Portal | Prakash Kunj Education Institute",
  robots: { index: false, follow: false },
};

export default function TeacherPage() {
  return (
    <section className="min-h-[72vh] bg-[#F4F7FC] py-14">
      <div className="mx-auto max-w-2xl px-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-wider text-chalkboard">
            Teacher Workspace
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-ink">Teacher Portal</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Teacher accounts are invited by the Admin (Pankaj Kumar). One-screen mobile attendance,
            homework review, marks entry, and offline Student ID creation are scheduled next in
            <strong> Phase 5</strong>.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/teacher/login"
              className="rounded-lg bg-ink px-5 py-2.5 text-sm font-bold text-white"
            >
              Teacher Sign In
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-ink"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
