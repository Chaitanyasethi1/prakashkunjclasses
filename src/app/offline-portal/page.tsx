import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { RoleLoginForm } from "@/components/RoleLoginForm";

export const metadata: Metadata = {
  title: "Offline Student Portal | Prakash Kunj Education Institute",
  robots: { index: false, follow: false },
};

export default function OfflinePortalPage() {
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
              <h1 className="font-display text-2xl font-bold leading-tight text-ink">
                Offline Student Portal
              </h1>
              <p className="text-xs text-slate-500">Sign in using your Student ID</p>
            </div>
          </div>

          <RoleLoginForm portal="offline-student" />

          <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-slate-700">
            Offline classroom students receive a printed Student ID and temporary password from
            Pankaj Kumar (changed on first login). Lost your slip? Call{" "}
            <a href={SITE_CONFIG.phonePrimaryHref} className="font-semibold text-ink underline">
              {SITE_CONFIG.phonePrimary}
            </a>
            .
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold">
            <Link href="/login" className="text-brand-blue hover:underline underline-offset-4">
              Online Student Sign In
            </Link>
            <Link href="/" className="text-slate-600 hover:text-ink">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
