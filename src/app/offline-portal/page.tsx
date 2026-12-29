import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { NotebookDateBox, TapeStrip } from "@/components/NotebookMotifs";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Offline Student Portal | Prakash Kunj Education Institute",
  robots: { index: false, follow: false },
};

export default function OfflinePortalPage() {
  return (
    <section className="graph-sheet min-h-[75vh] py-12 sm:py-18">
      <div className="mx-auto max-w-md px-4">
        <div className="relative border-2 border-ink bg-paper p-6 paper-shadow-lg sm:p-7">
          <TapeStrip className="absolute -top-3.5 left-1/2 -translate-x-1/2 rotate-2" />
          <div className="mb-4 flex items-center gap-3">
            <div className="relative h-12 w-12 shrink-0">
              <Image src="/images/prakash-kunj-mark.png" alt="Prakash Kunj logo" fill sizes="48px" className="object-contain" />
            </div>
            <span className="font-mono text-[10.5px] uppercase tracking-widest text-brand-blue">
              Prakash Kunj Education Institute
            </span>
          </div>
          <div className="mb-5 flex items-start justify-between gap-4 border-b border-red-pen/50 pb-4">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-widest text-chalkboard">
                Student ID Login
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
                Offline Student Portal
              </h1>
            </div>
            <NotebookDateBox label="ID Slip" pageNo="ID" />
          </div>

          <LoginForm mode="student-id" />

          <p className="mt-4 border border-ink/20 bg-sticky/65 p-3 text-[11.5px] leading-relaxed text-ink">
            Offline classroom students receive a printed Student ID and temporary password from
            Pankaj Kumar (changed on first login). Lost your slip? Call{" "}
            <a href={SITE_CONFIG.phonePrimaryHref} className="font-bold underline">
              {SITE_CONFIG.phonePrimary}
            </a>
            .
          </p>

          <div className="mt-5 flex items-center justify-between text-xs font-semibold">
            <Link href="/login" className="underline decoration-red-pen underline-offset-4">
              Email Sign In (Student/Teacher/Admin)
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
