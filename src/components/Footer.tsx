"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Download, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COURSES } from "@/config/courses";
import { SOCIAL_LINKS } from "@/config/addon";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function Footer() {
  const { lang } = useLanguage();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallHelp, setShowInstallHelp] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
    } else {
      setShowInstallHelp((v) => !v);
    }
  };

  const year = new Date().getFullYear();
  const waHref = buildWhatsAppUrl(
    "Hello Pankaj Sir, I would like to enquire about classes at Prakash Kunj Education Institute."
  );

  return (
    <footer className="border-t-4 border-brand-sky bg-ink text-paper pb-20 md:pb-0 no-print">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Exact 4-column layout per Add-On Spec */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo & short description + Install as app (NO App Store/Play Store buttons!) */}
          <div>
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
            <p className="mt-4 text-sm leading-relaxed text-paper/80">
              {lang === "hi"
                ? "कक्षा 6–12 और होम ट्यूशन के लिए अवंतिका, रोहिणी सेक्टर-1 में सीधी, कॉपी-पेन आधारित पढ़ाई।"
                : "Class 6–12 coaching and home tuition in Avantika, Rohini Sector-1, Delhi. Taught directly by Pankaj Kumar."}
            </p>

            {/* Install as app (PWA) */}
            <div className="mt-5">
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex h-9 items-center gap-2 border border-marigold bg-transparent px-3.5 text-xs font-bold text-marigold transition-colors hover:bg-marigold hover:text-ink"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{lang === "hi" ? "ऐप की तरह इंस्टॉल करें" : "Install as app"}</span>
              </button>
              {showInstallHelp && (
                <p className="mt-2 max-w-[260px] border border-paper/20 bg-paper/10 p-2 text-[11px] leading-relaxed text-paper/85">
                  {lang === "hi"
                    ? "फ़ोन पर ब्राउज़र मेन्यू (⋮ या Share) खोलकर 'Add to Home screen' चुनें।"
                    : "In your browser menu (⋮ or Share), tap “Add to Home screen” to keep Prakash Kunj one tap away."}
                </p>
              )}
            </div>

            {/* Social icons rendered ONLY if verified links exist in config */}
            {SOCIAL_LINKS.length > 0 && (
              <div className="mt-4 flex gap-3 text-xs">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-marigold"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Explore */}
          <div>
            <h3 className="border-b border-marigold/45 pb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-marigold">
              {lang === "hi" ? "एक्सप्लोर" : "Explore"}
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
                  {lang === "hi" ? "होम ट्यूशन" : "Home Tuition"}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-marigold hover:underline underline-offset-4">
                  {lang === "hi" ? "हमारे बारे में" : "About Us"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h3 className="border-b border-marigold/45 pb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-marigold">
              {lang === "hi" ? "सहायता" : "Support"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/85">
              <li>
                <Link href="/contact#write-to-us" className="hover:text-marigold hover:underline underline-offset-4">
                  {lang === "hi" ? "हमें लिखें (Write to Us)" : "Write to Us"}
                </Link>
              </li>
              <li>
                <Link href="/study-corner" className="hover:text-marigold hover:underline underline-offset-4">
                  {lang === "hi" ? "स्टडी कॉर्नर" : "Study Corner"}
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-marigold hover:underline underline-offset-4">
                  {lang === "hi" ? "छात्र रजिस्ट्रेशन" : "Student Registration"}
                </Link>
              </li>
              <li>
                <Link href="/offline-portal" className="hover:text-marigold hover:underline underline-offset-4">
                  {lang === "hi" ? "ऑफ़लाइन छात्र पोर्टल" : "Offline Student Portal"}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-marigold hover:underline underline-offset-4">
                  {lang === "hi" ? "गोपनीयता नीति" : "Privacy Policy"}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-marigold hover:underline underline-offset-4">
                  {lang === "hi" ? "नियम व शर्तें" : "Terms of Use"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="border-b border-marigold/45 pb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-marigold">
              {lang === "hi" ? "संपर्क" : "Contact"}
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

        <div className="mt-12 flex flex-col gap-2 border-t border-paper/15 pt-5 font-mono text-[11px] text-paper/65 md:flex-row md:items-center md:justify-between md:pr-52">
          <p>© {year} {SITE_CONFIG.name}.</p>
          <p>No ads. No fabricated ratings, toppers, or stock classroom photos.</p>
        </div>
      </div>
    </footer>
  );
}
