import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RoleLoginForm } from "@/components/RoleLoginForm";

export const metadata: Metadata = {
  title: "Teacher Sign In | Prakash Kunj Education Institute",
  robots: { index: false, follow: false },
};

export default function TeacherLoginPage() {
  return (
    <section className="min-h-[75vh] bg-[#EEF4F1] py-14 sm:py-20">
      <div className="mx-auto max-w-md px-4">
        <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8">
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
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-chalkboard">
                Faculty Workspace
              </p>
              <h1 className="font-display text-2xl font-bold leading-tight text-ink">
                Teacher Sign In
              </h1>
            </div>
          </div>

          <RoleLoginForm portal="teacher" />

          <div className="mt-5 border-t border-slate-100 pt-4 text-center text-xs">
            <Link href="/" className="text-slate-500 hover:text-ink">
              ← Return to website
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
