import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { NotebookDateBox, TapeStrip } from "@/components/NotebookMotifs";

export const metadata: Metadata = {
  title: "Sign Up | Prakash Kunj Education Institute",
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return (
    <section className="ruled-paper paper-fiber min-h-[75vh] py-14 sm:py-20">
      <div className="mx-auto max-w-lg px-4">
        <div className="relative border-2 border-ink bg-paper p-7 paper-shadow-lg">
          <TapeStrip className="absolute -top-3 right-8 rotate-6" />
          <div className="mb-4 flex items-center gap-3">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden bg-paper">
              <Image src="/images/prakash-kunj-logo.jpg" alt="Prakash Kunj Classes logo" fill sizes="48px" className="object-contain mix-blend-multiply" />
            </div>
            <span className="font-mono text-[10.5px] uppercase tracking-widest text-brand-blue">
              Prakash Kunj Education Institute
            </span>
          </div>
          <div className="flex items-start justify-between gap-4 border-b border-red-pen/50 pb-4">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-widest text-red-pen">
                Online Student Registration
              </p>
              <h1 className="mt-1 font-display text-3xl font-bold text-ink">Sign Up</h1>
            </div>
            <NotebookDateBox label="Phase 3" pageNo="S1" />
          </div>

          <p className="mt-4 text-sm leading-relaxed text-graphite">
            Online student registration (name, class, subjects, school, parent contact, and
            parental consent with admin approval) goes live in <strong>Phase 3</strong> when
            Firebase Auth &amp; Firestore Security Rules are wired.
          </p>

          <div className="mt-5 border-l-4 border-chalkboard bg-paper-warm p-3.5 text-sm text-ink">
            For admissions today, speak directly with {SITE_CONFIG.contactPerson} at{" "}
            <a href={SITE_CONFIG.phonePrimaryHref} className="font-bold underline">
              {SITE_CONFIG.phonePrimary}
            </a>{" "}
            or submit an{" "}
            <Link href="/contact" className="font-bold underline">
              enquiry
            </Link>
            .
          </div>

          <Link
            href="/"
            className="mt-6 inline-block border-b-2 border-red-pen font-display text-sm font-semibold italic text-ink"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
