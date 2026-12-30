import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RegistrationForm } from "@/components/RegistrationForm";

export const metadata: Metadata = {
  title: "Student Registration | Prakash Kunj Education Institute",
  description:
    "3-step online student registration with parental consent for Prakash Kunj Education Institute, Avantika, Rohini Sector-1.",
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return (
    <section className="min-h-[80vh] bg-[#F4F7FC] py-12 sm:py-16">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-3">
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
              <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                Register for Classes
              </h1>
              <p className="text-xs text-slate-500">
                3-step online admission form · Prakash Kunj Education Institute
              </p>
            </div>
          </div>
          <p className="mt-3 text-sm text-slate-600">
            Submit student details, parent contact, and parental consent. Your application
            receives a reference number and stays pending until Pankaj Kumar approves it.
          </p>
        </div>

        <RegistrationForm />

        <div className="mt-6 flex items-center justify-between text-xs font-semibold">
          <Link href="/" className="text-slate-600 hover:text-ink">
            ← Back to Home
          </Link>
          <Link href="/offline-portal" className="text-brand-blue hover:underline underline-offset-4">
            Already have a Student ID?
          </Link>
        </div>
      </div>
    </section>
  );
}
