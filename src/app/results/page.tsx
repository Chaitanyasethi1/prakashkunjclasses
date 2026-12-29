import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Award } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Results | Prakash Kunj Education Institute",
  description:
    "Verified student academic outcomes from Prakash Kunj Education Institute, Avantika, Rohini Sector-1, Delhi.",
  alternates: { canonical: "/results" },
  robots: { index: SITE_CONFIG.features.showResultsInNav, follow: true },
};

export default function ResultsPage() {
  const results = SITE_CONFIG.results;

  return (
    <section className="min-h-[65vh] bg-cream py-16 sm:py-22">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/75 hover:text-navy"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>
        <h1 className="mt-4 font-display text-4xl font-extrabold text-navy">Results</h1>

        {results.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-gold/40 bg-white p-10 text-center shadow-editorial">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sun/25 text-navy">
              <Award className="h-7 w-7" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-navy">
              Verified results will be published here
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
              We never invent toppers, percentages, or student counts. This page stays hidden from
              navigation until verified results are added by {SITE_CONFIG.contactPerson}.
            </p>
            <Link
              href="/study-corner"
              className="mt-6 inline-flex h-11 items-center rounded-full bg-navy px-6 text-sm font-semibold text-cream"
            >
              Explore Free Study Corner
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((r) => (
              <div
                key={r.id}
                className="rounded-3xl border border-navy/10 bg-white p-6 shadow-editorial"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-gold">
                  {r.className} · {r.year}
                </p>
                <p className="mt-2 font-display text-3xl font-extrabold text-navy">{r.score}</p>
                <p className="mt-1 text-sm font-semibold text-ink">{r.studentName}</p>
                <p className="text-xs text-muted">{r.subject}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
