import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { NotebookDateBox, TapeStrip } from "@/components/NotebookMotifs";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign In | Prakash Kunj Education Institute",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <section className="ruled-paper paper-fiber min-h-[75vh] py-12 sm:py-18">
      <div className="mx-auto max-w-md px-4">
        <div className="relative border-2 border-ink bg-paper p-6 paper-shadow-lg sm:p-7">
          <TapeStrip className="absolute -top-3.5 left-1/2 -translate-x-1/2 -rotate-2" />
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
              <p className="font-mono text-[10.5px] uppercase tracking-widest text-red-pen">
                Portal Entry
              </p>
              <h1 className="mt-1 font-display text-3xl font-bold text-ink">Sign In</h1>
            </div>
            <NotebookDateBox label="Auth" pageNo="L1" />
          </div>

          <LoginForm mode="email" />

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-4 text-xs font-semibold">
            <Link href="/offline-portal" className="text-brand-blue underline underline-offset-4">
              Offline Student ID Login
            </Link>
            <Link href="/signup" className="border-b border-ink text-ink hover:text-red-pen">
              New Student? Register →
            </Link>
          </div>

          <p className="mt-4 text-[11px] text-graphite">
            Need help accessing your account? Call{" "}
            <a href={SITE_CONFIG.phonePrimaryHref} className="font-bold text-ink underline">
              {SITE_CONFIG.phonePrimary}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
