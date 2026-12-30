import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign In | Prakash Kunj Education Institute",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <section className="min-h-[75vh] bg-[#F4F7FC] py-12 sm:py-16">
      <div className="mx-auto max-w-md px-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="relative h-11 w-11 shrink-0">
              <Image
                src="/images/prakash-kunj-mark.png"
                alt="Prakash Kunj logo"
                fill
                sizes="44px"
                className="object-contain"
              />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold leading-tight text-ink">Sign In</h1>
              <p className="text-xs text-slate-500">Prakash Kunj Education Institute</p>
            </div>
          </div>

          <LoginForm mode="email" />

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs font-semibold">
            <Link href="/offline-portal" className="text-brand-blue hover:underline underline-offset-4">
              Offline Student ID Login
            </Link>
            <Link href="/signup" className="text-ink hover:text-brand-blue hover:underline underline-offset-4">
              New Student? Register →
            </Link>
          </div>

          <p className="mt-4 text-[11.5px] text-slate-500">
            Need help accessing your account? Call{" "}
            <a href={SITE_CONFIG.phonePrimaryHref} className="font-semibold text-ink underline">
              {SITE_CONFIG.phonePrimary}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
