import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Prakash Kunj Education Institute",
  description:
    "Draft privacy policy for Prakash Kunj Education Institute. To be reviewed by a qualified professional for India DPDP children's data rules before launch.",
};

export default function PrivacyPage() {
  return (
    <section className="ruled-paper paper-fiber min-h-[70vh] py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="border-2 border-ink bg-paper p-7 paper-shadow sm:p-10">
          <p className="font-mono text-xs uppercase tracking-widest text-red-pen">
            Draft for Owner &amp; Legal Review
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            Privacy Policy
          </h1>
          <div className="mt-4 border-l-4 border-marigold bg-sticky/70 p-4 text-sm text-ink">
            <strong>Important:</strong> This draft will be expanded in Phase 2 and should be
            reviewed by a qualified professional regarding India&apos;s Digital Personal Data
            Protection (DPDP) Act provisions for children&apos;s personal data before public portal
            launch.
          </div>
          <p className="mt-5 text-sm leading-relaxed text-graphite">
            {SITE_CONFIG.name} collects only the minimum information required to respond to parent
            enquiries and operate classes (no ads, no third-party student tracking). Questions or
            deletion requests may be directed to {SITE_CONFIG.contactPerson} at{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold underline">
              {SITE_CONFIG.email}
            </a>{" "}
            or {SITE_CONFIG.phonePrimary}.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block border-b-2 border-red-pen font-display text-sm font-bold italic text-ink"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
