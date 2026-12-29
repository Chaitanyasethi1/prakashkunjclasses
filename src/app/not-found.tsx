import Link from "next/link";
import { NotebookDateBox, RedPenCircle } from "@/components/NotebookMotifs";

export default function NotFound() {
  return (
    <section className="ruled-paper paper-fiber min-h-[70vh] py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="flex items-start justify-between gap-4 border-b border-red-pen/55 pb-4">
          <p className="font-mono text-xs uppercase tracking-widest text-red-pen">
            Missing Page
          </p>
          <NotebookDateBox label="Error" pageNo="404" />
        </div>

        <h1 className="mt-6 font-display text-5xl font-bold text-ink sm:text-6xl">
          Page <RedPenCircle>404</RedPenCircle>
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-graphite">
          This page is not in our notebook. Use the links below to head back to the index.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="border-2 border-ink bg-ink px-5 py-2.5 text-sm font-bold text-paper shadow-[3px_3px_0_#FFB000]"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="border-2 border-ink bg-paper px-5 py-2.5 text-sm font-bold text-ink"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
