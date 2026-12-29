import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { NotebookDateBox, TapeStrip } from "@/components/NotebookMotifs";

export const metadata: Metadata = {
  title: "Offline Student Portal | Prakash Kunj Education Institute",
  robots: { index: false, follow: false },
};

export default function OfflinePortalPage() {
  return (
    <section className="graph-sheet min-h-[75vh] py-14 sm:py-20">
      <div className="mx-auto max-w-md px-4">
        <div className="relative border-2 border-ink bg-paper p-7 paper-shadow-lg">
          <TapeStrip className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-2" />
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
              <p className="font-mono text-[10.5px] uppercase tracking-widest text-chalkboard">
                Student ID Login
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
                Offline Student Portal
              </h1>
            </div>
            <NotebookDateBox label="Phase 3" pageNo="ID" />
          </div>

          <p className="mt-4 text-sm leading-relaxed text-graphite">
            Offline classroom students receive a printed Student ID and temporary password from
            their teacher or admin, with a required password change on first login. This login flow
            will be activated in <strong>Phase 3 &amp; Phase 5</strong>.
          </p>

          <p className="mt-4 border border-ink/20 bg-sticky/65 p-3 text-xs leading-relaxed text-ink">
            Online and offline students share one student record (<code className="font-mono">mode</code>{" "}
            field) inside the database. Call{" "}
            <a href={SITE_CONFIG.phonePrimaryHref} className="font-bold underline">
              {SITE_CONFIG.phonePrimary}
            </a>{" "}
            for assistance.
          </p>

          <div className="mt-6 flex items-center justify-between text-sm font-semibold">
            <Link href="/login" className="underline decoration-red-pen underline-offset-4">
              Regular Sign In
            </Link>
            <Link href="/" className="font-display italic text-ink hover:text-red-pen">
              ← Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
