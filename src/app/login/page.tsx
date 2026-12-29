import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { NotebookDateBox, TapeStrip } from "@/components/NotebookMotifs";

export const metadata: Metadata = {
  title: "Sign In | Prakash Kunj Education Institute",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <section className="ruled-paper paper-fiber min-h-[75vh] py-14 sm:py-20">
      <div className="mx-auto max-w-md px-4">
        <div className="relative border-2 border-ink bg-paper p-7 paper-shadow-lg">
          <TapeStrip className="absolute -top-3 left-6 -rotate-6" />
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
                Portal Entry
              </p>
              <h1 className="mt-1 font-display text-3xl font-bold text-ink">Sign In</h1>
            </div>
            <NotebookDateBox label="Phase 3" pageNo="L1" />
          </div>

          <p className="mt-4 text-sm leading-relaxed text-graphite">
            Account sign-in with email or Student ID (powered by <strong>Firebase Auth</strong>{" "}
            with Firestore Security Rules) is scheduled for <strong>Phase 3</strong> of the build.
          </p>

          <div className="mt-5 border-l-4 border-marigold bg-sticky/70 p-3.5 text-sm text-ink">
            Need help with classes right now? Call{" "}
            <a href={SITE_CONFIG.phonePrimaryHref} className="font-bold underline">
              {SITE_CONFIG.phonePrimary}
            </a>{" "}
            or visit{" "}
            <Link href="/contact" className="font-bold underline">
              Contact &amp; Enquiry
            </Link>
            .
          </div>

          <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
            <Link
              href="/offline-portal"
              className="border-2 border-ink bg-marigold px-4 py-2 text-ink shadow-[2px_2px_0_#13235A]"
            >
              Offline Student Portal
            </Link>
            <Link
              href="/signup"
              className="border-2 border-ink bg-paper px-4 py-2 text-ink"
            >
              Student Sign Up
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
