import type { Metadata } from "next";
import Link from "next/link";
import { NotebookDateBox } from "@/components/NotebookMotifs";

export const metadata: Metadata = {
  title: "Study Corner | Prakash Kunj Education Institute",
  description:
    "Percentage calculator, daily study planner, exam countdown, class quizzes, and formula sheets for Class VI–XII students.",
};

export default function StudyCornerPlaceholderPage() {
  return (
    <section className="graph-sheet min-h-[70vh] py-16 sm:py-22">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="border-2 border-ink bg-paper p-7 paper-shadow-lg sm:p-10">
          <div className="flex items-start justify-between gap-4 border-b border-red-pen/55 pb-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-chalkboard">
                Phase 2
              </p>
              <h1 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
                Study Corner
              </h1>
            </div>
            <NotebookDateBox label="Tools" pageNo="SC" />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-graphite sm:text-base">
            The interactive Study Corner — Board percentage calculator, printable daily study
            planner, configurable exam countdown, original class quizzes, and verified Maths &amp;
            Science formula sheets — is scheduled right next in <strong>Phase 2</strong>.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block border-b-2 border-red-pen font-display text-sm font-bold italic text-ink hover:text-red-pen"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
