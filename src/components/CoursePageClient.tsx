"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ExternalLink,
  Home,
  Info,
  MessageCircle,
} from "lucide-react";
import type { CourseConfig } from "@/config/courses";
import { SITE_CONFIG, buildWhatsAppUrl, getDemoCtaLabel } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { ChalkDoodles, HandUnderline, SunRayDivider } from "./SunMotif";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";
import { MultiStepEnquiryForm } from "./EnquiryForm";

export function CoursePageClient({ course }: { course: CourseConfig }) {
  const { lang } = useLanguage();
  const [selectedGroupIdx, setSelectedGroupIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeGroup = course.syllabusGroups[selectedGroupIdx] ?? course.syllabusGroups[0];
  const defaultClass =
    course.slug === "class-6-8" ? "7" : course.slug === "class-9-10" ? "10" : "12";

  const waHref = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.contactPerson}, I would like to enquire about ${course.titleEn} (${course.subjectsEn.join(", ")}) at ${SITE_CONFIG.name}.`
  );

  const heroTheme =
    course.accent === "navy"
      ? "bg-navy text-cream paper-grain-dark"
      : course.accent === "sun"
        ? "bg-gradient-to-b from-cream via-[#FFF6E0] to-sky-soft paper-grain"
        : "bg-gradient-to-b from-sky via-sky-soft to-cream paper-grain";

  const isDarkHero = course.accent === "navy";

  return (
    <div className="overflow-x-clip">
      {/* Hero */}
      <section className={`relative overflow-hidden py-14 sm:py-20 ${heroTheme}`}>
        <ChalkDoodles tone={isDarkHero ? "light" : "dark"} className="absolute inset-0 z-0" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
              isDarkHero ? "text-sun hover:text-sun-light" : "text-navy/75 hover:text-navy"
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === "hi" ? "होम पर लौटें" : "Back to Home"}</span>
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span
                className={`inline-flex rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-widest ${
                  isDarkHero ? "bg-sun/20 text-sun" : "bg-navy text-sun"
                }`}
              >
                {lang === "hi" ? course.badgeHi : course.badgeEn}
              </span>
              <h1
                className={`mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl ${
                  isDarkHero ? "text-cream" : "text-navy"
                }`}
              >
                <HandUnderline color="#FFB703">
                  {lang === "hi" ? course.titleHi : course.titleEn}
                </HandUnderline>
              </h1>
              <p
                className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${
                  isDarkHero ? "text-cream/82" : "text-ink/82"
                }`}
              >
                {lang === "hi" ? course.heroSubtitleHi : course.heroSubtitleEn}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {(lang === "hi" ? course.subjectsHi : course.subjectsEn).map((sub) => (
                  <span
                    key={sub}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                      isDarkHero
                        ? "border border-cream/20 bg-cream/10 text-cream"
                        : "border border-navy/15 bg-white text-navy shadow-xs"
                    }`}
                  >
                    {sub}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-sun px-7 text-sm font-bold text-navy shadow-sun-glow hover:bg-sun-light"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{getDemoCtaLabel(lang)}</span>
                </a>
                <a
                  href="#syllabus"
                  className={`inline-flex h-12 items-center gap-2 rounded-full border px-6 text-sm font-semibold transition-colors ${
                    isDarkHero
                      ? "border-cream/30 text-cream hover:bg-cream/10"
                      : "border-navy/20 bg-white text-navy hover:border-navy"
                  }`}
                >
                  <BookOpen className="h-4 w-4" />
                  <span>{lang === "hi" ? "अध्याय सूची देखें" : "View Chapter List"}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className={`rounded-3xl border p-6 sm:p-7 shadow-editorial ${
                  isDarkHero
                    ? "border-cream/15 bg-navy-soft/85 text-cream"
                    : "border-navy/10 bg-white text-navy"
                }`}
              >
                <p className="text-xs font-bold uppercase tracking-widest text-gold">
                  {lang === "hi" ? "कोर्स सारांश" : "Programme Snapshot"}
                </p>
                <ul className="mt-4 space-y-3 text-sm">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sun-deep" />
                    <span>
                      <strong>{lang === "hi" ? "स्थान:" : "Location:"}</strong>{" "}
                      {SITE_CONFIG.address.full}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sun-deep" />
                    <span>
                      <strong>{lang === "hi" ? "माध्यम:" : "Modes:"}</strong>{" "}
                      {lang === "hi"
                        ? "सेंटर कक्षाएँ और होम ट्यूशन उपलब्ध"
                        : "Centre classes & 1-to-1 Home Tuition"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sun-deep" />
                    <span>
                      <strong>{lang === "hi" ? "पाठ्यक्रम:" : "Syllabus:"}</strong>{" "}
                      {lang === "hi"
                        ? "NCERT / CBSE के वर्तमान आधिकारिक दिशानिर्देशों पर आधारित"
                        : "Aligned with official NCERT / CBSE guidelines"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Home className="mt-0.5 h-4 w-4 shrink-0 text-sun-deep" />
                    <span>
                      {lang === "hi"
                        ? "बैच समय व फीस के लिए पंकज कुमार से संपर्क करें।"
                        : "Contact Pankaj Kumar for current batch timings and fee details."}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SunRayDivider
        from={course.accent === "navy" ? "navy" : course.accent === "sun" ? "sky-soft" : "cream"}
        to="cream"
      />

      {/* Syllabus / Chapter Explorer */}
      <section id="syllabus" className="bg-cream py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
              {lang === "hi" ? "आधिकारिक NCERT / CBSE पाठ्यक्रम" : "Verified NCERT / CBSE Syllabus"}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              {lang === "hi" ? "अध्याय-वार पाठ्यक्रम सूची" : "Chapter-by-chapter syllabus"}
            </h2>
            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-gold/40 bg-white p-4 text-sm leading-relaxed text-ink/82 shadow-xs">
              <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
              <div>
                <p>{lang === "hi" ? course.syllabusNoteHi : course.syllabusNoteEn}</p>
                <div className="mt-2.5 flex flex-wrap gap-3">
                  {course.syllabusSources.map((src) => (
                    <a
                      key={src.url}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-navy underline decoration-sun decoration-2 underline-offset-4 hover:text-sun-deep"
                    >
                      <span>{src.label}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Subject / Class Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {course.syllabusGroups.map((group, idx) => {
              const active = idx === selectedGroupIdx;
              return (
                <button
                  key={`${group.classLabel}-${group.subjectName}`}
                  type="button"
                  onClick={() => setSelectedGroupIdx(idx)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    active
                      ? "bg-navy text-sun shadow-sm"
                      : "border border-navy/12 bg-white text-navy hover:border-gold"
                  }`}
                >
                  {group.classLabel} · {group.subjectName}
                </button>
              );
            })}
          </div>

          {/* Active Chapter Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeGroup.classLabel}-${activeGroup.subjectName}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="mt-6 rounded-[2rem] border border-navy/10 bg-white p-6 shadow-editorial sm:p-8"
            >
              <div className="flex flex-col gap-3 border-b border-navy/8 pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-gold">
                    {activeGroup.classLabel}
                    {activeGroup.bookTitle ? ` · ${activeGroup.bookTitle}` : ""}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-navy">
                    {activeGroup.subjectName}
                  </h3>
                  {activeGroup.note && (
                    <p className="mt-1 text-xs text-muted">{activeGroup.note}</p>
                  )}
                </div>
                <a
                  href={activeGroup.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-navy/15 bg-sky-soft px-4 py-2 text-xs font-bold text-navy hover:border-navy"
                >
                  <span>Source: {activeGroup.sourceLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {activeGroup.chapters.map((chapter, idx) => (
                  <li
                    key={chapter}
                    className="flex items-start gap-3 rounded-2xl border border-navy/8 bg-cream/65 p-3.5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-navy text-xs font-bold text-sun">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-medium leading-snug text-ink">{chapter}</span>
                  </li>
                ))}
              </ol>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Study Approach */}
      <section className="bg-sky py-16 sm:py-20 paper-grain">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
              {lang === "hi" ? "हमारी शिक्षण पद्धति" : "Study Approach"}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
              {lang === "hi"
                ? `${course.titleHi} के छात्रों को हम कैसे पढ़ाते हैं`
                : `How we approach ${course.titleEn}`}
            </h2>
          </Reveal>

          <StaggerGrid className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(lang === "hi" ? course.approachHi : course.approachEn).map((item, idx) => (
              <StaggerItem key={item.title}>
                <div className="flex h-full flex-col rounded-3xl border border-navy/10 bg-white/95 p-6 shadow-editorial">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sun text-sm font-extrabold text-navy">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* FAQ + Enquiry Form */}
      <section className="bg-cream py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                {lang === "hi" ? "सामान्य प्रश्न" : "Course FAQ"}
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-navy sm:text-3xl">
                {lang === "hi" ? "अभिभावकों के प्रश्न" : "Quick answers"}
              </h2>

              <div className="mt-6 space-y-3">
                {course.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.qEn}
                      className="overflow-hidden rounded-2xl border border-navy/10 bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                      >
                        <span className="font-display text-sm font-bold text-navy">
                          {lang === "hi" ? faq.qHi : faq.qEn}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-gold transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <p className="border-t border-navy/8 px-4 py-3.5 text-sm leading-relaxed text-muted">
                              {lang === "hi" ? faq.aHi : faq.aEn}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-gold/35 bg-sky-soft p-4 text-sm">
                <p className="font-semibold text-navy">
                  {lang === "hi"
                    ? "अन्य कक्षा के बारे में जानना चाहते हैं?"
                    : "Looking for another class?"}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <Link
                    href="/courses/class-6-8"
                    className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy border border-navy/10 hover:border-navy"
                  >
                    VI–VIII <ArrowRight className="h-3 w-3" />
                  </Link>
                  <Link
                    href="/courses/class-9-10"
                    className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy border border-navy/10 hover:border-navy"
                  >
                    IX–X <ArrowRight className="h-3 w-3" />
                  </Link>
                  <Link
                    href="/courses/class-11-12"
                    className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy border border-navy/10 hover:border-navy"
                  >
                    XI–XII <ArrowRight className="h-3 w-3" />
                  </Link>
                  <Link
                    href="/home-tuition"
                    className="inline-flex items-center gap-1 rounded-full bg-sun px-3 py-1 text-xs font-bold text-navy"
                  >
                    Home Tuition <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                {lang === "hi" ? "सीधी पूछताछ" : "Enquire Now"}
              </span>
              <h2 className="mt-2 mb-5 font-display text-2xl font-extrabold text-navy sm:text-3xl">
                {lang === "hi"
                  ? `${course.titleHi} के लिए व्हाट्सएप पूछताछ`
                  : `Enquire for ${course.titleEn}`}
              </h2>
              <MultiStepEnquiryForm defaultClass={defaultClass} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
