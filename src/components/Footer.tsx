"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COURSES } from "@/config/courses";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { lang, t } = useLanguage();
  const waHref = buildWhatsAppUrl(
    "Hello Pankaj Sir, I would like to enquire about classes at Prakash Kunj Education Institute."
  );

  return (
    <footer className="border-t-4 border-brand-sky bg-ink text-paper pb-20 md:pb-0 no-print">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden bg-white p-1 border border-brand-sky/60">
                <Image
                  src="/images/prakash-kunj-logo.jpg"
                  alt="Prakash Kunj Classes logo"
                  fill
                  sizes="56px"
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold leading-tight text-paper">
                  {lang === "hi" ? SITE_CONFIG.nameHi : SITE_CONFIG.name}
                </p>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-brand-sky">
                  Avantika · Rohini Sector-1
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/80">
              {lang === "hi"
                ? "अवंतिका, रोहिणी सेक्टर-1, दिल्ली में कक्षा 6–12 और होम ट्यूशन के लिए सीधी, कॉपी-पेन आधारित पढ़ाई।"
                : "Class 6–12 tuition and home tuition in Avantika, Rohini Sector-1, Delhi. Taught directly by Pankaj Kumar."}
            </p>
            <p className="mt-3 font-mono text-[11px] text-marigold-light">
              {lang === "hi" ? SITE_CONFIG.officeHoursNoteHi : SITE_CONFIG.officeHoursNoteEn}
            </p>
          </div>

          {/* Classes */}
          <div className="lg:col-span-3">
            <h3 className="border-b border-marigold/45 pb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-marigold">
              {t.footer.programmes}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/85">
              {COURSES.map((course) => (
                <li key={course.slug}>
                  <Link href={`/courses/${course.slug}`} className="hover:text-marigold hover:underline underline-offset-4">
                    {lang === "hi" ? course.shortTitleHi : course.shortTitleEn}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/home-tuition" className="hover:text-marigold hover:underline underline-offset-4">
                  {t.nav.homeTuition}
                </Link>
              </li>
            </ul>
          </div>

          {/* Site Index */}
          <div className="lg:col-span-2">
            <h3 className="border-b border-marigold/45 pb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-marigold">
              {lang === "hi" ? "पृष्ठ सूची" : "Pages"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/85">
              <li>
                <Link href="/study-corner" className="hover:text-marigold hover:underline underline-offset-4">
                  {t.nav.studyCorner}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-marigold hover:underline underline-offset-4">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-marigold hover:underline underline-offset-4">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-marigold hover:underline underline-offset-4">
                  {lang === "hi" ? "साइन इन" : "Sign In"}
                </Link>
              </li>
              <li>
                <Link href="/offline-portal" className="hover:text-marigold hover:underline underline-offset-4">
                  {lang === "hi" ? "ऑफ़लाइन पोर्टल" : "Offline Portal"}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-marigold hover:underline underline-offset-4">
                  {lang === "hi" ? "गोपनीयता नीति" : "Privacy"}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-marigold hover:underline underline-offset-4">
                  {lang === "hi" ? "नियम व शर्तें" : "Terms"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Exact NAP Contact */}
          <div className="lg:col-span-3">
            <h3 className="border-b border-marigold/45 pb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-marigold">
              {t.footer.contact}
            </h3>
            <div className="mt-4 space-y-3 text-sm text-paper/85">
              <p className="font-display font-bold text-paper">
                {lang === "hi" ? SITE_CONFIG.contactPersonHi : SITE_CONFIG.contactPerson}
              </p>
              <a
                href={SITE_CONFIG.map.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-marigold"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-marigold" />
                <span>{lang === "hi" ? SITE_CONFIG.address.fullHi : SITE_CONFIG.address.full}</span>
              </a>
              <a
                href={SITE_CONFIG.phonePrimaryHref}
                className="flex items-center gap-2.5 hover:text-marigold"
              >
                <Phone className="h-4 w-4 shrink-0 text-marigold" />
                <span>{SITE_CONFIG.phonePrimary}</span>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-marigold"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-marigold" />
                <span>{SITE_CONFIG.phoneWhatsApp} (WhatsApp)</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2.5 break-all hover:text-marigold"
              >
                <Mail className="h-4 w-4 shrink-0 text-marigold" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-paper/15 pt-5 font-mono text-[11px] text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {SITE_CONFIG.name}.</p>
          <p>No ads. No fabricated ratings, toppers, or stock classroom photos.</p>
        </div>
      </div>
    </footer>
  );
}
