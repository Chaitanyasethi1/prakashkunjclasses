"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { COURSES } from "@/config/courses";
import { SITE_CONFIG } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

type MegaKey = "class-6-8" | "class-9-10" | "class-11-12" | "home-tuition";

const MEGA_ITEMS: {
  key: MegaKey;
  labelEn: string;
  labelHi: string;
  href: string;
  descEn: string;
  descHi: string;
  cards: { titleEn: string; titleHi: string; noteEn: string; noteHi: string; href: string }[];
}[] = [
  {
    key: "class-6-8",
    labelEn: "Class VI – VIII",
    labelHi: "कक्षा 6 – 8",
    href: "/courses/class-6-8",
    descEn: "All subjects · Middle stage foundation",
    descHi: "सभी विषय · मिडिल स्टेज बुनियाद",
    cards: [
      { titleEn: "Mathematics", titleHi: "गणित", noteEn: "Ganita Prakash & basics", noteHi: "बुनियादी गणित व अभ्यास", href: "/courses/class-6-8" },
      { titleEn: "Science", titleHi: "विज्ञान", noteEn: "Curiosity NCERT chapters", noteHi: "NCERT विज्ञान अध्याय", href: "/courses/class-6-8" },
      { titleEn: "English & Hindi", titleHi: "अंग्रेज़ी व हिन्दी", noteEn: "Reading, grammar & writing", noteHi: "पठन, व्याकरण व लेखन", href: "/courses/class-6-8" },
      { titleEn: "Social Science", titleHi: "सामाजिक विज्ञान", noteEn: "Clear structured answers", noteHi: "व्यवस्थित उत्तर लेखन", href: "/courses/class-6-8" },
    ],
  },
  {
    key: "class-9-10",
    labelEn: "Class IX – X",
    labelHi: "कक्षा 9 – 10",
    href: "/courses/class-9-10",
    descEn: "Maths & Science · Board preparation",
    descHi: "गणित व विज्ञान · बोर्ड तैयारी",
    cards: [
      { titleEn: "Mathematics (041/241)", titleHi: "गणित (041/241)", noteEn: "NCERT + step-marking practice", noteHi: "NCERT व चरणबद्ध हल", href: "/courses/class-9-10" },
      { titleEn: "Science (086)", titleHi: "विज्ञान (086)", noteEn: "Physics, Chemistry & Biology", noteHi: "भौतिकी, रसायन व जीव विज्ञान", href: "/courses/class-9-10" },
    ],
  },
  {
    key: "class-11-12",
    labelEn: "Class XI – XII",
    labelHi: "कक्षा 11 – 12",
    href: "/courses/class-11-12",
    descEn: "Maths, Science & Accounts",
    descHi: "गणित, विज्ञान और अकाउंट्स",
    cards: [
      { titleEn: "Mathematics (041)", titleHi: "गणित (041)", noteEn: "Calculus, Algebra, Vectors", noteHi: "कैलकुलस, बीजगणित, वेक्टर", href: "/courses/class-11-12" },
      { titleEn: "Science", titleHi: "विज्ञान", noteEn: "Confirm active PCB/PCM on call", noteHi: "कॉल पर सक्रिय विषय पुष्टि करें", href: "/courses/class-11-12" },
      { titleEn: "Accountancy (055)", titleHi: "अकाउंटेंसी (055)", noteEn: "Journal, Partnership, Cash Flow", noteHi: "जर्नल, साझेदारी, कैश फ्लो", href: "/courses/class-11-12" },
    ],
  },
  {
    key: "home-tuition",
    labelEn: "Home Tuition",
    labelHi: "होम ट्यूशन",
    href: "/home-tuition",
    descEn: "1-to-1 guidance across Rohini",
    descHi: "रोहिणी में 1-टू-1 मार्गदर्शन",
    cards: [
      { titleEn: "Class VI–VIII Home", titleHi: "कक्षा 6–8 होम ट्यूशन", noteEn: "All subjects at home", noteHi: "घर पर सभी विषय", href: "/home-tuition" },
      { titleEn: "Class IX–XII Home", titleHi: "कक्षा 9–12 होम ट्यूशन", noteEn: "Maths, Science & Accounts", noteHi: "गणित, विज्ञान व अकाउंट्स", href: "/home-tuition" },
    ],
  },
];

export function Header() {
  const { lang, toggleLang, t } = useLanguage();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeKey, setActiveKey] = useState<MegaKey>("class-9-10");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(true);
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
    closeTimeout.current = setTimeout(() => setMenuOpen(false), 180);
  };

  const handleBookTestClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    if (pathname === "/") {
      const el = document.getElementById("book-your-test");
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const activeMega = MEGA_ITEMS.find((m) => m.key === activeKey) ?? MEGA_ITEMS[1];

  return (
    <header className="sticky top-0 z-50 w-full bg-paper border-b-2 border-ink no-print">
      <div className="border-b border-red-pen/45">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-2 px-3.5 sm:px-5 lg:px-6 xl:px-8">
          {/* Clean icon-only transparent logo mark */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5"
            aria-label={SITE_CONFIG.name}
          >
            <div className="relative h-11 w-11 shrink-0 sm:h-12 sm:w-12">
              <Image
                src="/images/prakash-kunj-mark.png"
                alt="Prakash Kunj logo"
                fill
                priority
                sizes="48px"
                className="object-contain"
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

          {/* Desktop Index Nav */}
          <nav
            className="hidden lg:flex items-center gap-2.5 xl:gap-4"
            aria-label="Primary navigation"
          >
            {/* "All Courses" two-column Mega Menu */}
            <div
              className="relative"
              onMouseEnter={openMenu}
              onMouseLeave={closeMenuSoon}
              onKeyDown={(e) => {
                if (e.key === "Escape") setMenuOpen(false);
              }}
            >
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="all-courses-mega"
                className={`inline-flex items-center gap-1 whitespace-nowrap border-b-2 py-1 text-[13.5px] font-semibold transition-colors ${
                  pathname.startsWith("/courses") || menuOpen
                    ? "border-red-pen text-ink"
                    : "border-transparent text-ink/90 hover:border-marigold hover:text-ink"
                }`}
              >
                <span>{lang === "hi" ? "सभी कोर्स" : "All Courses"}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${menuOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    id="all-courses-mega"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 top-full mt-3 grid w-[650px] grid-cols-12 border-2 border-ink bg-paper paper-shadow-lg"
                  >
                    {/* Left column: class groups */}
                    <div className="col-span-5 border-r-2 border-ink/15 bg-paper-warm p-2">
                      <p className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-red-pen">
                        {lang === "hi" ? "कक्षा चुनें" : "Programmes"}
                      </p>
                      <div className="space-y-1">
                        {MEGA_ITEMS.map((item) => {
                          const isActive = item.key === activeKey;
                          return (
                            <Link
                              key={item.key}
                              href={item.href}
                              onMouseEnter={() => setActiveKey(item.key)}
                              onFocus={() => setActiveKey(item.key)}
                              className={`flex items-center justify-between px-3 py-2.5 text-left transition-colors ${
                                isActive
                                  ? "bg-ink text-paper"
                                  : "text-ink hover:bg-sticky/70"
                              }`}
                            >
                              <span>
                                <span className="block font-display text-sm font-bold">
                                  {lang === "hi" ? item.labelHi : item.labelEn}
                                </span>
                                <span
                                  className={`block text-[11px] ${
                                    isActive ? "text-paper/80" : "text-graphite"
                                  }`}
                                >
                                  {lang === "hi" ? item.descHi : item.descEn}
                                </span>
                              </span>
                              <ArrowRight
                                className={`h-3.5 w-3.5 shrink-0 ${
                                  isActive ? "text-marigold" : "text-ink/40"
                                }`}
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    {/* Right panel: subject cards for hovered item */}
                    <div className="col-span-7 p-4">
                      <div className="flex items-baseline justify-between border-b border-rule pb-2">
                        <p className="font-display text-base font-bold text-ink">
                          {lang === "hi" ? activeMega.labelHi : activeMega.labelEn}
                        </p>
                        <Link
                          href={activeMega.href}
                          className="text-xs font-semibold text-brand-blue underline underline-offset-4"
                        >
                          {lang === "hi" ? "पूरा पाठ्यक्रम →" : "Full page →"}
                        </Link>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2.5">
                        {activeMega.cards.map((card) => (
                          <Link
                            key={card.titleEn}
                            href={card.href}
                            className="border border-ink/20 bg-paper-warm/50 p-3 transition-colors hover:border-ink hover:bg-sticky/55"
                          >
                            <p className="font-display text-sm font-bold leading-snug text-ink">
                              {lang === "hi" ? card.titleHi : card.titleEn}
                            </p>
                            <p className="mt-0.5 text-[11.5px] leading-snug text-graphite">
                              {lang === "hi" ? card.noteHi : card.noteEn}
                            </p>
                          </Link>
                        ))}
                      </div>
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

          {/* Right Action Cluster: Book Your Test + हिन्दी + Offline Portal + Sign In + Sign Up */}
          <div className="flex shrink-0 items-center gap-1.5">
            <Link
              href="/#book-your-test"
              onClick={handleBookTestClick}
              className="hidden md:inline-flex h-8.5 items-center whitespace-nowrap border-2 border-ink bg-marigold px-2.5 text-[12px] font-bold text-ink shadow-[2px_2px_0_#061B3A] transition-transform hover:-translate-y-0.5 xl:px-3 xl:text-[12.5px]"
            >
              {lang === "hi" ? "टेस्ट बुक करें" : "Book Your Test"}
            </Link>

            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === "en" ? "Switch to Hindi" : "Switch to English"}
              className="whitespace-nowrap border border-ink/35 bg-paper-warm px-2 py-1.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-sticky"
            >
              {lang === "en" ? "हिन्दी" : "EN"}
            </button>

            <span aria-hidden="true" className="hidden lg:inline-block mx-0.5 h-5 w-px bg-ink/20" />

            <Link
              href="/offline-portal"
              className="hidden xl:inline-flex items-center whitespace-nowrap border-b-2 border-brand-sky px-1 py-1 text-[12.5px] font-semibold text-ink transition-colors hover:text-brand-blue"
            >
              {lang === "hi" ? "ऑफ़लाइन पोर्टल" : "Offline Portal"}
            </Link>

            <Link
              href="/login"
              className="hidden lg:inline-flex h-8.5 items-center whitespace-nowrap border border-ink/40 bg-paper px-2.5 text-[12px] font-semibold text-ink transition-colors hover:border-brand-blue hover:text-brand-blue xl:text-[12.5px]"
            >
              {lang === "hi" ? "साइन इन" : "Sign In"}
            </Link>

            <Link
              href="/signup"
              className="hidden sm:inline-flex h-8.5 items-center whitespace-nowrap border-2 border-ink bg-ink px-3 text-[12px] font-bold text-paper shadow-[2px_2px_0_#0078D7] transition-transform hover:-translate-y-0.5 hover:bg-brand-blue hover:border-brand-blue xl:text-[12.5px]"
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

      {/* Mobile Drawer with tap accordion for All Courses */}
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
              <div className="border-y border-ink/25">
                <button
                  type="button"
                  onClick={() => setMobileCoursesOpen((v) => !v)}
                  aria-expanded={mobileCoursesOpen}
                  className="flex w-full items-center justify-between py-3 font-mono text-xs font-bold uppercase tracking-widest text-red-pen"
                >
                  <span>{lang === "hi" ? "सभी कोर्स" : "All Courses"}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${mobileCoursesOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {mobileCoursesOpen && (
                  <div className="divide-y divide-ink/12 border-t border-ink/12 pb-2">
                    {COURSES.map((course) => (
                      <Link
                        key={course.slug}
                        href={`/courses/${course.slug}`}
                        className="block py-2.5 font-display text-base font-bold text-ink"
                      >
                        {lang === "hi" ? course.shortTitleHi : course.shortTitleEn}
                      </Link>
                    ))}
                    <Link
                      href="/home-tuition"
                      className="block py-2.5 font-display text-base font-bold text-chalkboard"
                    >
                      {lang === "hi" ? "होम ट्यूशन (रोहिणी)" : "Home Tuition (Rohini)"}
                    </Link>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-medium text-ink">
                <Link href="/study-corner" className="py-1 underline decoration-rule underline-offset-4">
                  {t.nav.studyCorner}
                </Link>
                <Link href="/about" className="py-1 underline decoration-rule underline-offset-4">
                  {t.nav.about}
                </Link>
                <Link href="/contact" className="py-1 underline decoration-rule underline-offset-4">
                  {t.nav.contact}
                </Link>
                <Link href="/contact#write-to-us" className="py-1 underline decoration-rule underline-offset-4">
                  {lang === "hi" ? "हमें लिखें" : "Write to Us"}
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-2 border-t border-ink/15 pt-3">
                <Link
                  href="/#book-your-test"
                  onClick={handleBookTestClick}
                  className="col-span-2 flex h-10 items-center justify-center border-2 border-ink bg-marigold text-sm font-bold text-ink shadow-[2px_2px_0_#061B3A]"
                >
                  {lang === "hi" ? "फ्री टेस्ट बुक करें" : "Book Your Test (Free)"}
                </Link>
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
                  className="col-span-2 flex h-10 items-center justify-center border border-ink/40 bg-paper-warm text-sm font-bold text-ink"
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
