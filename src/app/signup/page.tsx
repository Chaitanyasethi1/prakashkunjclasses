import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NotebookDateBox, TapeStrip } from "@/components/NotebookMotifs";
import { RegistrationForm } from "@/components/RegistrationForm";

export const metadata: Metadata = {
  title: "Student Registration | Prakash Kunj Education Institute",
  description:
    "3-step online student registration with parental consent for Prakash Kunj Education Institute, Avantika, Rohini Sector-1.",
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return (
    <section className="ruled-paper paper-fiber min-h-[80vh] py-12 sm:py-18">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="relative mb-6">
          <TapeStrip className="absolute -top-3 right-8 rotate-6" />
          <div className="border-2 border-ink bg-paper p-5 paper-shadow sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 shrink-0">
                  <Image
                    src="/images/prakash-kunj-mark.png"
                    alt="Prakash Kunj logo"
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-widest text-brand-blue">
                    3-Step Student Registration
                  </p>
                  <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                    Register for Classes
                  </h1>
                </div>
              </div>
              <NotebookDateBox label="Pending" pageNo="R1" />
            </div>
            <p className="mt-3 text-sm text-graphite">
              Submit student details, parent contact, and parental consent. Your application
              receives a reference number and stays pending until Pankaj Kumar approves it.
            </p>
          </div>
        </div>

        <RegistrationForm />

        <div className="mt-6 flex items-center justify-between text-sm">
          <Link href="/" className="border-b border-red-pen font-display italic text-ink hover:text-red-pen">
            ← Back to Home
          </Link>
          <Link href="/offline-portal" className="font-mono text-xs font-semibold text-brand-blue underline">
            Already have a Student ID?
          </Link>
        </div>
      </div>
    </section>
  );
}
