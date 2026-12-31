import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RoleLoginForm } from "@/components/RoleLoginForm";

export const metadata: Metadata = {
  title: "Admin Sign In | Prakash Kunj",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <section className="min-h-[80vh] bg-[#0B162B] py-14 sm:py-20">
      <div className="mx-auto max-w-md px-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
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
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-red-pen">
                Authorized Only
              </p>
              <h1 className="font-display text-2xl font-bold leading-tight text-ink">
                Admin Console
              </h1>
            </div>
          </div>

          <RoleLoginForm portal="admin" />

          <div className="mt-5 border-t border-slate-100 pt-4 text-center text-xs">
            <Link href="/" className="text-slate-500 hover:text-ink">
              ← Return to public website
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
