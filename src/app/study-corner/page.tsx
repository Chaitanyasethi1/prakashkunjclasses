import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Study Corner | Prakash Kunj Education Institute",
  description:
    "Percentage calculator, daily study planner, exam countdown, class quizzes, and formula sheets for Class VI–XII students.",
};

export default function StudyCornerPlaceholderPage() {
  return (
    <section className="min-h-[70vh] bg-[#F4F7FC] py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
          <div className="border-b border-slate-100 pb-4">
            <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              Study Corner
            </h1>
            <p className="mt-1 text-xs font-semibold text-brand-blue">
              Free student tools &amp; formula sheets
            </p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            The interactive Study Corner — Board percentage calculator, printable daily study
            planner, configurable exam countdown, original class quizzes, and verified Maths &amp;
            Science formula sheets — is scheduled right next in <strong>Phase 2</strong>.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block text-sm font-semibold text-brand-blue hover:underline underline-offset-4"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
