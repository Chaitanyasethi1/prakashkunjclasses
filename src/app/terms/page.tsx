import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms | Prakash Kunj Education Institute",
  description: "Draft terms of use for Prakash Kunj Education Institute website.",
};

export default function TermsPage() {
  return (
    <section className="ruled-paper paper-fiber min-h-[70vh] py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="border-2 border-ink bg-paper p-7 paper-shadow sm:p-10">
          <p className="font-mono text-xs uppercase tracking-widest text-red-pen">
            Draft for Owner Review
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            Terms of Use
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-graphite">
            Full terms governing student portal accounts, live class links, fee receipts, and
            acceptable use will be completed in Phase 2 and reviewed by{" "}
            {SITE_CONFIG.contactPerson} before production launch.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block border-b-2 border-red-pen font-display text-sm font-bold italic text-ink"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
