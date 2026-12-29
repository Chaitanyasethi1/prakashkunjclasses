"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { COURSES } from "@/config/courses";
import { SITE_CONFIG } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

export function Header() {
  const { lang, toggleLang, t } = useLanguage();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
    setMobileOpen(false);
  }

  const openMenu = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setMenuOpen(true);
  };
  const closeMenuSoon = () => {
    closeTimeout.current = setTimeout(() => setMenuOpen(false), 140);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-paper border-b-2 border-ink no-print">
      {/* Single clean school-register masthead row — portal buttons right beside हिन्दी */}
      <div className="border-b border-red-pen/45">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-2 px-3.5 sm:px-5 lg:px-6 xl:px-8">
          {/* Brand with real Prakash Kunj logo */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5"
            aria-label={SITE_CONFIG.name}
          >
            <div className="relative h-11 w-11 shrink-0 overflow-hidden bg-paper sm:h-12 sm:w-12">
              <Image
                src="/images/prakash-kunj-logo.jpg"
                alt="Prakash Kunj Classes logo"
                fill
                priority
                sizes="48px"
                className="object-contain mix-blend-multiply"
              />
            </div>
            <div className="leading-[1.15]">
              <span className="block whitespace-nowrap font-display text-[17px] font-bold tracking-tight text-ink pb-[1px] sm:text-[19px]">
                {lang === "hi" ? t.brand : "Prakash Kunj"}
              </span>
              <span className="block whitespace-nowrap text-[9.5px] font-semibold uppercase tracking-[0.12em] text-brand-blue">
                {lang === "hi" ? t.brandSub : "Education Institute"}
              </span>
            </div>
          </Link>

          {/* Desktop Index-Tab Navigation */}
          <nav
            className="hidden lg:flex items-center gap-3.5 xl:gap-5"
            aria-label="Primary navigation"
          >
            <div
              className="relative"
              onMouseEnter={openMenu}
              onMouseLeave={closeMenuSoon}
            >
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                className={`inline-flex items-center gap-1 whitespace-nowrap border-b-2 py-1 text-[13.5px] font-medium transition-colors ${
                  pathname.startsWith("/courses") || menuOpen
                    ? "border-red-pen text-ink font-semibold"
                    : "border-transparent text-ink/85 hover:border-marigold hover:text-ink"
                }`}
              >
                <span>{t.nav.courses}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${menuOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 top-full mt-3 w-[340px] border-2 border-ink bg-paper p-2 paper-shadow"
                  >
                    <p className="border-b border-rule px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-red-pen">
                      {lang === "hi" ? "कक्षा अनुक्रमणिका" : "Class Index"}
                    </p>
                    <div className="divide-y divide-rule/70">
                      {COURSES.map((course, idx) => (
                        <Link
                          key={course.slug}
                          href={`/courses/${course.slug}`}
                          className="block px-3 py-2.5 text-sm transition-colors hover:bg-sticky/65"
                        >
                          <span className="mr-2 font-mono text-[11px] text-red-pen">
                            0{idx + 1}.
                          </span>
                          <span className="font-display font-bold text-ink">
                            {lang === "hi" ? course.titleHi : course.titleEn}
                          </span>
                          <p className="ml-6 text-xs text-graphite">
                            {(lang === "hi" ? course.subjectsHi : course.subjectsEn)
                              .slice(0, 3)
                              .join(", ")}
                          </p>
                        </Link>
                      ))}
                      <Link
                        href="/home-tuition"
                        className="block px-3 py-2.5 text-sm font-semibold text-chalkboard hover:bg-sticky/65"
                      >
                        <span className="mr-2 font-mono text-[11px] text-red-pen">04.</span>
                        {lang === "hi" ? "होम ट्यूशन (रोहिणी)" : "Home Tuition (Rohini)"}
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {[
              { href: "/home-tuition", label: t.nav.homeTuition },
              { href: "/study-corner", label: t.nav.studyCorner },
              { href: "/about", label: t.nav.about },
              ...(SITE_CONFIG.features.showResultsInNav
                ? [{ href: "/results", label: t.nav.results }]
                : []),
              ...(SITE_CONFIG.features.showGalleryInNav
                ? [{ href: "/gallery", label: t.nav.gallery }]
                : []),
              { href: "/contact", label: t.nav.contact },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap border-b-2 py-1 text-[13.5px] font-medium transition-colors ${
                  pathname === item.href
                    ? "border-red-pen text-ink font-semibold"
                    : "border-transparent text-ink/85 hover:border-marigold hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Action Cluster: हिन्दी + Offline Portal + Sign In + Sign Up (ALL in one line!) */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === "en" ? "Switch to Hindi" : "Switch to English"}
              className="whitespace-nowrap border border-ink/35 bg-paper-warm px-2.5 py-1.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-sticky"
            >
              {lang === "en" ? "हिन्दी" : "EN"}
            </button>

            <span aria-hidden="true" className="hidden lg:inline-block h-5 w-px bg-ink/20 mx-0.5" />

            <Link
              href="/offline-portal"
              className="hidden lg:inline-flex items-center whitespace-nowrap border-b-2 border-brand-sky px-1.5 py-1 text-[12.5px] font-semibold text-ink transition-colors hover:text-brand-blue xl:text-[13px]"
            >
              {lang === "hi" ? "ऑफ़लाइन पोर्टल" : "Offline Student Portal"}
            </Link>

            <Link
              href="/login"
              className="hidden lg:inline-flex h-8.5 items-center whitespace-nowrap border border-ink/40 bg-paper px-3 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue hover:text-brand-blue xl:text-[13px]"
            >
              {lang === "hi" ? "साइन इन" : "Sign In"}
            </Link>

            <Link
              href="/signup"
              className="hidden sm:inline-flex h-8.5 items-center whitespace-nowrap border-2 border-ink bg-ink px-3.5 text-[12.5px] font-bold text-paper shadow-[2px_2px_0_#0078D7] transition-transform hover:-translate-y-0.5 hover:bg-brand-blue hover:border-brand-blue xl:text-[13px]"
            >
              {lang === "hi" ? "साइन अप" : "Sign Up"}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center border border-ink/40 bg-paper text-ink lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Register Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b-2 border-ink bg-paper ruled-paper lg:hidden"
          >
            <div className="space-y-4 px-4 py-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-red-pen">
                  {t.nav.courses}
                </p>
                <div className="mt-2 divide-y divide-ink/15 border-y border-ink/25">
                  {COURSES.map((course) => (
                    <Link
                      key={course.slug}
                      href={`/courses/${course.slug}`}
                      className="block py-2.5 font-display text-base font-bold text-ink"
                    >
                      {lang === "hi" ? course.shortTitleHi : course.shortTitleEn}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-medium text-ink">
                <Link href="/home-tuition" className="py-1 underline decoration-rule underline-offset-4">
                  {t.nav.homeTuition}
                </Link>
                <Link href="/study-corner" className="py-1 underline decoration-rule underline-offset-4">
                  {t.nav.studyCorner}
                </Link>
                <Link href="/about" className="py-1 underline decoration-rule underline-offset-4">
                  {t.nav.about}
                </Link>
                <Link href="/contact" className="py-1 underline decoration-rule underline-offset-4">
                  {t.nav.contact}
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-2 border-t border-ink/15 pt-3">
                <Link
                  href="/login"
                  className="flex h-10 items-center justify-center border border-ink bg-paper text-sm font-semibold text-ink"
                >
                  {lang === "hi" ? "साइन इन" : "Sign In"}
                </Link>
                <Link
                  href="/signup"
                  className="flex h-10 items-center justify-center border border-ink bg-ink text-sm font-semibold text-paper"
                >
                  {lang === "hi" ? "साइन अप" : "Sign Up"}
                </Link>
                <Link
                  href="/offline-portal"
                  className="col-span-2 flex h-10 items-center justify-center border-2 border-ink bg-marigold text-sm font-bold text-ink"
                >
                  {lang === "hi" ? "ऑफ़लाइन छात्र पोर्टल (Student ID)" : "Offline Student Portal (Student ID)"}
                </Link>
                <a
                  href={SITE_CONFIG.phonePrimaryHref}
                  className="col-span-2 flex h-10 items-center justify-center gap-2 border-2 border-ink bg-paper-warm text-sm font-bold text-ink"
                >
                  <Phone className="h-4 w-4 text-red-pen" />
                  <span>Call {SITE_CONFIG.phonePrimary}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
