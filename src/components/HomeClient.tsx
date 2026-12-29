"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import {
  COURSE_FINDER_OPTIONS,
  COURSES,
  SUBJECT_EXPLORER_TABS,
  getCourseBySlug,
} from "@/config/courses";
import { SITE_CONFIG, buildWhatsAppUrl, getDemoCtaLabel } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { BookYourTestSection } from "./BookYourTestSection";
import { BannerCarousel } from "./BannerCarousel";
import { LearnModesStrip } from "./LearnModesStrip";
import {
  AccountsSketchSvg,
  AllSubjectsSketchSvg,
  MathsSketchSvg,
  NotebookDateBox,
  RedPenTick,
  RedPenUnderline,
  ScienceSketchSvg,
  TapeStrip,
} from "./NotebookMotifs";

export function HomeClient() {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  // Course Finder
  const [finderClassId, setFinderClassId] = useState("10");
  const finderClassObj = useMemo(
    () => COURSE_FINDER_OPTIONS.find((c) => c.id === finderClassId) ?? COURSE_FINDER_OPTIONS[4],
    [finderClassId]
  );
  const [finderSubject, setFinderSubject] = useState("Mathematics");
  const activeFinderSubject = finderClassObj.subjects.includes(finderSubject)
    ? finderSubject
    : finderClassObj.subjects[0];
  const matchedCourse = getCourseBySlug(finderClassObj.slug);

  // Subject Explorer
  const [activeTabId, setActiveTabId] = useState<string>("maths");
  const activeTab =
    SUBJECT_EXPLORER_TABS.find((tab) => tab.id === activeTabId) ?? SUBJECT_EXPLORER_TABS[0];

  // Portal Preview tab
  const [portalTab, setPortalTab] = useState<"student" | "teacher" | "admin">("student");

  // FAQ
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const finderWaUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.contactPerson}, I am interested in ${finderClassObj.label} – ${activeFinderSubject} at ${SITE_CONFIG.name}. Please share batch timings and details.`
  );
  const homeTuitionWaUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.contactPerson}, I would like to ask about home tuition availability in Rohini.`
  );
  const teacherWaUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.contactPerson}, I would like to speak with you regarding classes at ${SITE_CONFIG.name}.`
  );
  const closingWaUrl = buildWhatsAppUrl(
    lang === "hi"
      ? "नमस्ते पंकज सर, मुझे प्रकाश कुंज एजुकेशन इंस्टीट्यूट की कक्षाओं की जानकारी चाहिए।"
      : "Hello Pankaj Sir, I would like to book a demo session at Prakash Kunj Education Institute."
  );

  const portalSpecs = {
    student: {
      titleEn: "Student Portal",
      titleHi: "छात्र पोर्टल",
      subtitleEn: "Calm daily workspace in English or Hindi",
      subtitleHi: "अंग्रेज़ी या हिन्दी में शांत दैनिक डैशबोर्ड",
      rows:
        lang === "hi"
          ? [
              ["आज की कक्षा", "अगली कक्षा, विषय और समय (Asia/Kolkata)"],
              ["होमवर्क", "फ़ोटो अपलोड, स्थिति और शिक्षक की टिप्पणी"],
              ["अंक और प्रगति", "विषयवार रुझान और टिप्पणी — कोई सार्वजनिक रैंकिंग नहीं"],
              ["उपस्थिति कैलेंडर", "बैचवार मासिक रिकॉर्ड"],
              ["पाठ्यक्रम व नोट्स", "अध्याय प्रगति और सुरक्षित सामग्री डाउनलोड"],
            ]
          : [
              ["Today view", "Next class, pending homework, and fresh notices"],
              ["Homework", "Photo upload, submission status, and teacher feedback"],
              ["Marks & trend", "Subject progress & remarks — no public ranking"],
              ["Attendance calendar", "Monthly record per enrolled batch"],
              ["Syllabus & notes", "Chapter tick-offs and private signed downloads"],
            ],
    },
    teacher: {
      titleEn: "Teacher Portal",
      titleHi: "शिक्षक पोर्टल",
      subtitleEn: "Designed for phone use in under 2 minutes",
      subtitleHi: "फ़ोन पर 2 मिनट से कम समय में दैनिक कार्य",
      rows:
        lang === "hi"
          ? [
              ["एक-स्क्रीन उपस्थिति", "'सभी उपस्थित' बटन सहित तेज़ हाज़िरी"],
              ["होमवर्क प्रबंधन", "कार्य दें, फ़ोटो देखें, टिप्पणी कर वापस भेजें"],
              ["टेस्ट और अंक ग्रिड", "ड्राफ़्ट → पब्लिश, अधिकतम अंक जाँच, अनुपस्थित ≠ 0"],
              ["पाठ्यक्रम टिक-ऑफ़", "पूर्ण अध्याय सीधे चिह्नित करें"],
              ["ऑफ़लाइन छात्र जोड़ें", "Student ID और प्रिंटेबल पासवर्ड स्लिप"],
            ]
          : [
              ["One-screen attendance", "Quick marking with “mark all present”"],
              ["Homework review", "Create, attach notes, review, and return"],
              ["Marks grid", "Draft → publish, max-marks check, absent ≠ 0, CSV import"],
              ["Syllabus tick-off", "Update batch chapter progress in one tap"],
              ["Add offline student", "Instant Student ID & printable login slip"],
            ],
    },
    admin: {
      titleEn: "Owner / Admin Portal",
      titleHi: "एडमिन पोर्टल",
      subtitleEn: "Run the whole institute without a developer",
      subtitleHi: "बिना डेवलपर के पूरा संस्थान नियंत्रित करें",
      rows:
        lang === "hi"
          ? [
              ["खाता स्वीकृति", "नए ऑनलाइन छात्र आवेदन और शिक्षक आमंत्रण"],
              ["बैच और टाइम-टेबल", "टकराव जाँच (clash detection) और सत्र पदोन्नति"],
              ["पूछताछ रजिस्टर", "स्थिति और फ़ॉलो-अप तारीख सहित लीड प्रबंधन"],
              ["फ़ीस रसीदें", "मैनुअल फ़ीस प्रविष्टि और प्रिंटेबल रसीद"],
              ["ऑडिट लॉग व नियंत्रण", "गैलरी/परिणाम प्रकाशन, CSV एक्सपोर्ट और सुरक्षा लॉग"],
            ]
          : [
              ["Account approvals", "Approve student sign-ups and invite teachers"],
              ["Batches & timetable", "Clash detection and session-to-session promotion"],
              ["Enquiries register", "Track website leads with status & follow-up date"],
              ["Manual fee entries", "Issue printable receipts; optional student visibility"],
              ["Audit log & controls", "Publish results/gallery, CSV export, deletion requests"],
            ],
    },
  };

  const activePortal = portalSpecs[portalTab];

  const studyCornerItems =
    lang === "hi"
      ? [
          { num: "01", title: "बोर्ड % कैलकुलेटर", desc: "कुल और बेस्ट-ऑफ़-5 प्रतिशत तुरंत जोड़ें।" },
          { num: "02", title: "प्रिंटेबल डेली प्लानर", desc: "अपनी दिनचर्या बनाएं और स्टडी टेबल के लिए प्रिंट करें।" },
          { num: "03", title: "कक्षा-वार क्विज़", desc: "तुरंत व्याख्या सहित मौलिक गणित, विज्ञान और अकाउंट्स प्रश्न।" },
          { num: "04", title: "सत्यापित फ़ॉर्मूला शीट", desc: "गणित और विज्ञान के जाँचे हुए प्रमुख सूत्र।" },
        ]
      : [
          { num: "01", title: "Board % Calculator", desc: "Total and Best-of-5 percentage computed cleanly from your marks." },
          { num: "02", title: "Daily Study Planner", desc: "Build a desk schedule and print a crisp black-and-white copy." },
          { num: "03", title: "Class Quizzes", desc: "Original MCQs with instant explanations — no login needed." },
          { num: "04", title: "Formula Sheets", desc: "Checked Maths and Science formulas organised by topic." },
        ];

  return (
    <div className="overflow-x-clip bg-paper text-ink">
      {/* =================================================================
          0. BOOK YOUR TEST (Directly under header, above banner carousel)
      ================================================================== */}
      <BookYourTestSection />

      {/* =================================================================
          1. FULL-WIDTH HOME BANNER CAROUSEL
      ================================================================== */}
      <BannerCarousel />

      {/* =================================================================
          1b. CHOOSE HOW YOU LEARN BEST (4 real modes, notebook card strip)
      ================================================================== */}
      <LearnModesStrip />

      {/* =================================================================
          2. COURSE FINDER (Graph-paper sheet, asymmetric layout)
      ================================================================== */}
      <section className="relative border-b-2 border-ink graph-sheet py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-chalkboard">
                {lang === "hi" ? "ग्राफ़ शीट · कोर्स खोजें" : "Graph Sheet · Find Your Batch"}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {lang === "hi" ? "दो कदम में सही कक्षा चुनें" : "Pick the class, pick the subject"}
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-graphite sm:text-base">
                {lang === "hi"
                  ? "कक्षा और विषय चुनते ही सीधे व्हाट्सएप संदेश और पूरा अध्याय-वार पाठ्यक्रम मिल जाएगा।"
                  : "See which programme fits and send a pre-filled WhatsApp note directly to Pankaj Kumar."}
              </p>

              {/* Step 1 */}
              <div className="mt-7">
                <p className="mb-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-red-pen">
                  {t.finder.step1}
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {COURSE_FINDER_OPTIONS.map((cls) => {
                    const active = finderClassId === cls.id;
                    return (
                      <button
                        key={cls.id}
                        type="button"
                        onClick={() => {
                          setFinderClassId(cls.id);
                          setFinderSubject(cls.subjects[0]);
                        }}
                        className={`whitespace-nowrap border-2 px-2.5 py-2 font-mono text-[11.5px] font-bold transition-colors sm:px-3 ${
                          active
                            ? "border-ink bg-ink text-paper shadow-[2px_2px_0_#FFB000]"
                            : "border-ink/35 bg-paper text-ink hover:border-ink hover:bg-sticky/65"
                        }`}
                      >
                        {lang === "hi" ? cls.labelHi : cls.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2 */}
              <div className="mt-6">
                <p className="mb-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-red-pen">
                  {t.finder.step2}
                </p>
                <div className="flex flex-wrap gap-2">
                  {finderClassObj.subjects.map((sub) => {
                    const active = activeFinderSubject === sub;
                    return (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => setFinderSubject(sub)}
                        className={`border-2 px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                          active
                            ? "border-ink bg-marigold text-ink shadow-[2px_2px_0_#13235A]"
                            : "border-ink/25 bg-paper text-ink hover:border-ink"
                        }`}
                      >
                        {sub}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Matched Course Index Slip */}
            <div className="lg:col-span-5 lg:pt-6">
              <div className="relative border-2 border-ink bg-paper p-6 paper-shadow-lg sm:p-7">
                <TapeStrip className="absolute -top-3 left-8 -rotate-6" />
                <div className="flex items-start justify-between gap-4 border-b border-red-pen/50 pb-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-red-pen">
                      {lang === "hi" ? "मेल खाने वाला बैच" : "Matched Programme"}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                      {lang === "hi" ? matchedCourse.titleHi : matchedCourse.titleEn}
                    </h3>
                  </div>
                  <NotebookDateBox
                    label={activeFinderSubject.split(" ")[0]}
                    pageNo={finderClassObj.id}
                  />
                </div>

                <p className="mt-4 text-sm font-semibold text-chalkboard">
                  {activeFinderSubject} ·{" "}
                  {lang === "hi"
                    ? "सेंटर या होम ट्यूशन"
                    : "Centre (Avantika) or Home Tuition"}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-graphite">
                  {lang === "hi" ? matchedCourse.summaryHi : matchedCourse.summaryEn}
                </p>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={finderWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 border-2 border-ink bg-marigold px-4 text-sm font-bold text-ink shadow-[2px_2px_0_#13235A] hover:bg-marigold-light"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.finder.whatsAppCta}</span>
                  </a>
                  <Link
                    href={`/courses/${matchedCourse.slug}`}
                    className="inline-flex h-11 items-center justify-center border-2 border-ink bg-paper px-4 text-sm font-semibold text-ink hover:bg-sticky/60"
                  >
                    {lang === "hi" ? "अध्याय सूची" : "Full Syllabus"}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. THREE CLASS SECTIONS (Distinct editorial layouts — NOT 3 identical cards!)
      ================================================================== */}
      <section id="courses" className="relative border-b-2 border-ink ruled-paper paper-fiber py-16 sm:py-22">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl border-l-4 border-red-pen pl-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-red-pen">
              {lang === "hi" ? "तीन कक्षा स्तर" : "Classes Taught"}
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
              {lang === "hi"
                ? "हर कक्षा के लिए अलग ध्यान, अलग गति"
                : "Different stage, different study rhythm"}
            </h2>
          </div>

          <div className="mt-12 space-y-12">
            {/* Band A: Class VI–VIII — wide open ledger strip */}
            <div className="grid gap-6 border-y-2 border-ink bg-paper/90 py-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-chalkboard">
                  01 · {lang === "hi" ? COURSES[0].badgeHi : COURSES[0].badgeEn}
                </p>
                <h3 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
                  {lang === "hi" ? COURSES[0].titleHi : COURSES[0].titleEn}
                </h3>
                <p className="mt-1 font-display text-lg italic text-red-pen">
                  {lang === "hi" ? "सभी विषय" : "All Subjects"}
                </p>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-graphite sm:text-[15px]">
                  {lang === "hi" ? COURSES[0].summaryHi : COURSES[0].summaryEn}
                </p>
                <p className="mt-3 font-mono text-xs text-ink">
                  Maths · Science · English · Social Science · Hindi
                </p>
              </div>
              <div className="lg:col-span-2 lg:text-right">
                <Link
                  href="/courses/class-6-8"
                  className="inline-flex items-center gap-1.5 border-b-2 border-red-pen py-1 font-display text-sm font-bold text-ink hover:text-red-pen"
                >
                  <span>{lang === "hi" ? "विवरण" : "Open syllabus"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Band B: Class IX–X — asymmetric ink-blue slip + side teacher note */}
            <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
              <div className="border-2 border-ink bg-ink p-7 text-paper paper-shadow-lg sm:p-9 lg:col-span-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-marigold/40 pb-3">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-marigold">
                    02 · {lang === "hi" ? COURSES[1].badgeHi : COURSES[1].badgeEn}
                  </p>
                  <span className="font-mono text-[11px] text-paper/70">CBSE 041 / 241 · 086</span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-bold text-paper sm:text-4xl">
                  {lang === "hi" ? COURSES[1].titleHi : COURSES[1].titleEn} —{" "}
                  <em className="text-marigold italic">Maths &amp; Science</em>
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper/85 sm:text-[15.5px]">
                  {lang === "hi" ? COURSES[1].summaryHi : COURSES[1].summaryEn}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/courses/class-9-10"
                    className="inline-flex items-center gap-2 border-2 border-marigold bg-marigold px-5 py-2.5 text-sm font-bold text-ink hover:bg-marigold-light"
                  >
                    <span>{lang === "hi" ? "अध्याय सूची देखें" : "View Class 9–10 chapters"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="relative flex flex-col justify-between sticky-note border border-[#DCCE7A] p-6 lg:col-span-4 lg:rotate-1">
                <TapeStrip className="absolute -top-3 left-6 -rotate-6" />
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-red-pen">
                    {lang === "hi" ? "बोर्ड टिप्पणी" : "Board Note"}
                  </p>
                  <p className="mt-2 font-display text-lg font-bold leading-snug text-ink">
                    {lang === "hi"
                      ? "साफ़ चरण-लेखन और नामांकित आरेख — बोर्ड अंक इन्हीं से पक्के होते हैं।"
                      : "Full steps in Maths and neat labelled diagrams in Science — practised every week."}
                  </p>
                </div>
                <p className="mt-5 border-t border-ink/20 pt-2.5 font-mono text-[11px] text-ink/80">
                  NCERT-first · Pre-board checks
                </p>
              </div>
            </div>

            {/* Band C: Class XI–XII — split notebook sheet */}
            <div className="grid gap-8 border-2 border-ink bg-paper-warm p-6 sm:p-9 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-red-pen">
                  03 · {lang === "hi" ? COURSES[2].badgeHi : COURSES[2].badgeEn}
                </p>
                <h3 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
                  {lang === "hi" ? COURSES[2].titleHi : COURSES[2].titleEn}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-graphite sm:text-[15px]">
                  {lang === "hi" ? COURSES[2].summaryHi : COURSES[2].summaryEn}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-ink">
                  <span className="inline-flex items-center gap-1.5">
                    <RedPenTick className="h-4 w-4" /> Mathematics (041)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <RedPenTick className="h-4 w-4" /> Science*
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <RedPenTick className="h-4 w-4" /> Accountancy (055)
                  </span>
                </div>
                <p className="mt-3 font-mono text-[11px] text-graphite">
                  {lang === "hi"
                    ? "*विज्ञान के सक्रिय विषय (Physics/Chemistry/Biology) पंकज कुमार से पुष्टि करें।"
                    : "*Exact active Science subjects (Physics / Chemistry / Biology) confirmed by Pankaj Kumar on enquiry."}
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 border-t-2 border-ink/15 pt-5 lg:col-span-5 lg:border-l-2 lg:border-t-0 lg:pl-8 lg:pt-0">
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-chalkboard">
                  {lang === "hi" ? "अधिकृत स्रोत" : "Official Syllabus"}
                </p>
                <p className="text-sm text-ink">
                  {lang === "hi"
                    ? "रेशनलाइज़्ड NCERT पुस्तकों और CBSE पाठ्यक्रम के अनुसार अध्याय-वार सूची।"
                    : "Chapter lists linked directly to official NCERT & CBSE curriculum documents."}
                </p>
                <Link
                  href="/courses/class-11-12"
                  className="mt-2 inline-flex items-center gap-2 border-2 border-ink bg-ink px-5 py-2.5 text-sm font-bold text-paper shadow-[3px_3px_0_#FFB000] hover:bg-chalkboard"
                >
                  <span>{lang === "hi" ? "कक्षा 11–12 पाठ्यक्रम" : "See Class 11–12 syllabus"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. SUBJECT EXPLORER (Folder index tabs + original inline SVG sketches)
      ================================================================== */}
      <section className="border-b-2 border-ink bg-paper-warm py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-red-pen">
                {lang === "hi" ? "विषय अनुक्रमणिका" : "Subject Explorer"}
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
                <RedPenUnderline>
                  {lang === "hi" ? "हर विषय में हमारी तैयारी" : "How each subject is handled"}
                </RedPenUnderline>
              </h2>
            </div>

            {/* Folder-tab switcher */}
            <div className="flex flex-wrap gap-1 border-b-2 border-ink">
              {SUBJECT_EXPLORER_TABS.map((tab) => {
                const active = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`border-x-2 border-t-2 px-4 py-2 font-mono text-xs font-bold transition-colors ${
                      active
                        ? "border-ink bg-paper text-ink -mb-[2px]"
                        : "border-transparent bg-paper-edge/60 text-graphite hover:text-ink"
                    }`}
                  >
                    {lang === "hi" ? tab.labelHi : tab.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="grid gap-8 border-x-2 border-b-2 border-ink bg-paper p-6 sm:p-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-chalkboard">
                  {lang === "hi" ? activeTab.classesHi : activeTab.classesEn}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                  {lang === "hi" ? activeTab.headlineHi : activeTab.headlineEn}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-graphite sm:text-base">
                  {lang === "hi" ? activeTab.bodyHi : activeTab.bodyEn}
                </p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {(lang === "hi" ? activeTab.highlightsHi : activeTab.highlightsEn).map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-ink">
                      <RedPenTick className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/courses/${activeTab.relatedSlug}`}
                  className="mt-6 inline-flex items-center gap-1.5 border-b-2 border-red-pen py-1 font-display text-sm font-bold text-ink hover:text-red-pen"
                >
                  <span>{t.explorer.exploreLink}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="flex flex-col items-center justify-center border-2 border-dashed border-ink/25 bg-paper-warm/70 p-6 lg:col-span-5">
                {activeTab.id === "maths" && <MathsSketchSvg />}
                {activeTab.id === "science" && <ScienceSketchSvg />}
                {activeTab.id === "accounts" && <AccountsSketchSvg />}
                {activeTab.id === "all" && <AllSubjectsSketchSvg />}
                <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-graphite">
                  Original notebook sketch
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* =================================================================
          5. HOW WE TEACH — THE ONE DEEP GREEN CHALKBOARD SECTION (#1F4D3A)
      ================================================================== */}
      <section className="relative border-y-4 border-ink chalkboard py-18 text-chalk sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-chalk/25 pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-marigold">
                {lang === "hi" ? "ब्लैकबोर्ड · पढ़ाने का तरीका" : "Chalkboard · How We Teach"}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-chalk sm:text-5xl">
                {lang === "hi" ? "हर अध्याय इसी क्रम से चलता है" : "Five steps for every chapter"}
              </h2>
            </div>

            {SITE_CONFIG.features.showDraftTimelineNotice && (
              <p className="border border-marigold/65 px-3 py-1.5 font-mono text-[11px] text-marigold-light">
                {lang === "hi"
                  ? "प्रारूप — पंकज कुमार की पुष्टि शेष"
                  : "Draft flow — to be confirmed by Pankaj Kumar"}
              </p>
            )}
          </div>

          <ol className="mt-10 divide-y divide-chalk/20">
            {t.timeline.steps.map((step, idx) => (
              <li
                key={step.title}
                className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
              >
                <span className="font-display text-3xl italic text-marigold sm:col-span-2">
                  0{idx + 1}.
                </span>
                <h3 className="font-display text-2xl font-bold text-chalk sm:col-span-3">
                  {step.title}
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-chalk/85 sm:col-span-7 sm:text-base">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-6 font-mono text-[11px] text-chalk/60">
            {lang === "hi"
              ? "चॉकबोर्ड पर हल • कॉपी में अभ्यास • अगले अध्याय से पहले शंका समाधान"
              : "Worked on the board · Practised in the notebook · Doubts cleared before moving on"}
          </p>
        </div>
      </section>

      {/* =================================================================
          6. HOME TUITION (Taped illustration + sticky note)
      ================================================================== */}
      <section className="border-b-2 border-ink ruled-paper paper-fiber py-16 sm:py-22">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="relative lg:col-span-6">
              <TapeStrip className="absolute -top-3 left-8 z-20 -rotate-12" />
              <TapeStrip className="absolute -top-3 right-8 z-20 rotate-12" />
              <div className="border-2 border-ink bg-paper p-2.5 paper-shadow-lg">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-ink/20">
                  <Image
                    src="/images/home-tuition.jpg"
                    alt="Illustrated tutor guiding a student at a sunlit home study table"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="mt-2 font-mono text-[10.5px] uppercase tracking-wider text-graphite">
                Original illustration · Home Tuition
              </p>
            </div>

            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-red-pen">
                {lang === "hi" ? "रोहिणी में होम ट्यूशन" : "Home Tuition in Rohini"}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
                {lang === "hi"
                  ? "सेंटर पर न आ सकें तो घर पर पढ़ाई"
                  : "One-to-one teaching at your own table"}
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-graphite sm:text-base">
                {t.homeTuition.sub}
              </p>

              <ul className="mt-5 space-y-2.5">
                {t.homeTuition.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm font-medium text-ink">
                    <RedPenTick className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={homeTuitionWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 border-2 border-ink bg-marigold px-5 text-sm font-bold text-ink shadow-[3px_3px_0_#13235A] hover:bg-marigold-light"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.homeTuition.cta}</span>
                </a>
                <Link
                  href="/home-tuition"
                  className="inline-flex h-11 items-center border-2 border-ink bg-paper px-5 text-sm font-semibold text-ink hover:bg-sticky/65"
                >
                  {lang === "hi" ? "पूरा विवरण" : "Home Tuition Details"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          7. PORTAL PREVIEW (Honest structural preview — live screenshots added in Phases 4–6)
      ================================================================== */}
      <section className="border-b-2 border-ink bg-paper-warm py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-chalkboard">
                {lang === "hi" ? "पोर्टल की झलक" : "Student · Teacher · Owner Portals"}
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
                {lang === "hi"
                  ? "एक ही शांत जगह — पढ़ाई का पूरा हिसाब"
                  : "Everything for a batch, on one calm screen"}
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(["student", "teacher", "admin"] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPortalTab(key)}
                  className={`border-2 px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider ${
                    portalTab === key
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/35 bg-paper text-ink hover:border-ink"
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 border-2 border-ink bg-paper p-5 paper-shadow-lg sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-ink">
                  {lang === "hi" ? activePortal.titleHi : activePortal.titleEn}
                </h3>
                <p className="text-xs text-graphite">
                  {lang === "hi" ? activePortal.subtitleHi : activePortal.subtitleEn}
                </p>
              </div>
              <span className="border border-red-pen/65 bg-sticky/70 px-3 py-1 font-mono text-[10.5px] font-semibold text-red-pen">
                {lang === "hi"
                  ? "लेआउट पूर्वावलोकन — लाइव स्क्रीनशॉट चरण 4–6 में"
                  : "Structure preview — real screenshots captured in Phases 4–6"}
              </span>
            </div>

            <div className="mt-2 divide-y divide-rule">
              {activePortal.rows.map(([label, desc]) => (
                <div
                  key={label}
                  className="grid gap-1 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <p className="font-display text-sm font-bold text-ink sm:col-span-4">{label}</p>
                  <p className="text-sm text-graphite sm:col-span-8">{desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-ink/15 pt-4 text-xs font-semibold">
              <Link href="/signup" className="underline decoration-marigold decoration-2 underline-offset-4">
                {lang === "hi" ? "ऑनलाइन छात्र साइन अप" : "Online Student Sign Up"}
              </Link>
              <Link href="/offline-portal" className="underline decoration-red-pen decoration-2 underline-offset-4">
                {lang === "hi" ? "ऑफ़लाइन छात्र पोर्टल (Student ID)" : "Offline Student Portal (Student ID)"}
              </Link>
              <Link href="/login" className="underline decoration-ink underline-offset-4">
                {lang === "hi" ? "साइन इन" : "Sign In"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          8. MEET YOUR TEACHER (Pankaj Kumar)
      ================================================================== */}
      <section className="border-b-2 border-ink ruled-paper paper-fiber py-16 sm:py-22">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col items-start lg:col-span-4">
              <div className="relative w-full max-w-[300px]">
                <TapeStrip className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 rotate-2" />
                <div className="border-2 border-ink bg-paper p-2 paper-shadow-lg">
                  <div className="relative aspect-square w-full overflow-hidden border border-ink/20">
                    <Image
                      src="/images/teacher-portrait.jpg"
                      alt="Illustrated portrait placeholder representing Pankaj Kumar"
                      fill
                      sizes="300px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
              <p className="mt-2.5 max-w-[300px] font-mono text-[10.5px] leading-snug text-graphite">
                {lang === "hi"
                  ? "प्रतीकात्मक चित्रण — वास्तविक फ़ोटो उपलब्ध होने पर बदला जाएगा।"
                  : "Illustration placeholder — real photograph will be added by the owner."}
              </p>
            </div>

            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-red-pen">
                {lang === "hi" ? "आपके शिक्षक" : "Meet Your Teacher"}
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
                {SITE_CONFIG.contactPerson}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/90">
                {t.teacher.body}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-graphite">
                {lang === "hi"
                  ? "सटीक बैच समय, फीस या अनुभव से जुड़े किसी भी प्रश्न के लिए सीधे कॉल या व्हाट्सएप करें — हम यहाँ कोई काल्पनिक दावा नहीं लिखते।"
                  : "Call or WhatsApp directly for current batch timings, fees, or questions. We do not publish unverified counts, ratings, or qualifications."}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.phonePrimaryHref}
                  className="inline-flex h-11 items-center gap-2 border-2 border-ink bg-ink px-5 text-sm font-bold text-paper shadow-[3px_3px_0_#FFB000]"
                >
                  <Phone className="h-4 w-4 text-marigold" />
                  <span>{SITE_CONFIG.phonePrimary}</span>
                </a>
                <a
                  href={teacherWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 border-2 border-ink bg-marigold px-5 text-sm font-bold text-ink shadow-[3px_3px_0_#13235A]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp {SITE_CONFIG.phoneWhatsApp}</span>
                </a>
                <Link
                  href="/about"
                  className="inline-flex h-11 items-center border-b-2 border-red-pen px-2 font-display text-sm font-bold italic text-ink hover:text-red-pen"
                >
                  {lang === "hi" ? "हमारे बारे में →" : "About Prakash Kunj →"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          9. STUDY CORNER PREVIEW (Graph-paper ledger list + taped desk illustration)
      ================================================================== */}
      <section className="border-b-2 border-ink graph-sheet py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-chalkboard">
                {lang === "hi" ? "निःशुल्क स्टडी कॉर्नर" : "Free Study Corner"}
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
                {lang === "hi"
                  ? "बिना लॉगिन काम आने वाले स्टडी टूल्स"
                  : "Useful tools, open to every student"}
              </h2>

              <div className="mt-6 divide-y divide-ink/20 border-y-2 border-ink">
                {studyCornerItems.map((item) => (
                  <Link
                    key={item.num}
                    href="/study-corner"
                    className="group grid gap-1 py-4 px-2 transition-colors hover:bg-sticky/55 sm:grid-cols-12 sm:items-baseline"
                  >
                    <span className="font-mono text-xs font-bold text-red-pen sm:col-span-1">
                      {item.num}
                    </span>
                    <span className="font-display text-lg font-bold text-ink sm:col-span-4">
                      {item.title}
                    </span>
                    <span className="text-sm text-graphite sm:col-span-6">{item.desc}</span>
                    <ArrowRight className="hidden h-4 w-4 justify-self-end text-red-pen sm:block sm:col-span-1 transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>

              <Link
                href="/study-corner"
                className="mt-6 inline-flex h-11 items-center gap-2 border-2 border-ink bg-ink px-6 text-sm font-bold text-paper shadow-[3px_3px_0_#FFB000]"
              >
                <span>{lang === "hi" ? "स्टडी कॉर्नर खोलें" : "Open Study Corner"}</span>
                <ArrowRight className="h-4 w-4 text-marigold" />
              </Link>
            </div>

            <div className="relative lg:col-span-5">
              <TapeStrip className="absolute -top-3 left-10 z-20 -rotate-6" />
              <div className="border-2 border-ink bg-paper p-2 paper-shadow-lg">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-ink/20">
                  <Image
                    src="/images/study-corner.jpg"
                    alt="Illustrated student desk with geometry notebook, calculator, ruler and chai"
                    fill
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="mt-2 font-mono text-[10.5px] uppercase tracking-wider text-graphite">
                Original illustration · Study Corner
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          10. PARENT FAQ (Ruled Q&A ledger with red-pen +/− markers)
      ================================================================== */}
      <section className="border-b-2 border-ink ruled-paper paper-fiber py-16 sm:py-22">
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-red-pen">
            {t.faq.kicker}
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
            {t.faq.title}
          </h2>

          <div className="mt-8 divide-y divide-ink/20 border-y-2 border-ink bg-paper/95">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors hover:bg-sticky/45 sm:px-6"
                  >
                    <span className="font-display text-base font-bold text-ink sm:text-lg">
                      {item.q}
                    </span>
                    <span className="shrink-0 font-mono text-xl font-bold leading-none text-red-pen">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-rule px-4 pb-5 pt-3 text-sm leading-relaxed text-graphite sm:px-6 sm:text-[15px]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          11. MAP, ADDRESS & DIRECTIONS
      ================================================================== */}
      <section className="border-b-2 border-ink bg-paper-warm py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between border-2 border-ink bg-paper p-6 paper-shadow sm:p-8 lg:col-span-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-red-pen">
                  {t.map.kicker}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
                  {t.map.title}
                </h2>

                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-red-pen" />
                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-wider text-graphite">
                        {t.map.addressLabel}
                      </p>
                      <p className="font-semibold text-ink">
                        {lang === "hi" ? SITE_CONFIG.address.fullHi : SITE_CONFIG.address.full}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                    <div className="space-y-0.5 font-semibold text-ink">
                      <a href={SITE_CONFIG.phonePrimaryHref} className="block hover:text-red-pen">
                        {SITE_CONFIG.phonePrimary}
                      </a>
                      <a href={teacherWaUrl} target="_blank" rel="noopener noreferrer" className="block hover:text-red-pen">
                        {SITE_CONFIG.phoneWhatsApp} (WhatsApp)
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="break-all font-semibold text-ink hover:text-red-pen"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.map.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 border-2 border-ink bg-ink px-4 text-sm font-bold text-paper shadow-[3px_3px_0_#FFB000]"
                >
                  <Navigation className="h-4 w-4 text-marigold" />
                  <span>{t.map.directionsCta}</span>
                </a>
                <a
                  href={SITE_CONFIG.map.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 border-2 border-ink bg-paper px-4 text-sm font-semibold text-ink"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Maps</span>
                </a>
              </div>
            </div>

            <div className="border-2 border-ink bg-paper p-2 paper-shadow lg:col-span-7">
              <iframe
                title="Map showing Avantika, Rohini Sector-1, Delhi 110085"
                src={SITE_CONFIG.map.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[320px] w-full border border-ink/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          12. CLOSING CALL
      ================================================================== */}
      <section className="bg-paper ruled-paper py-16 sm:py-22">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative border-2 border-ink bg-sticky p-7 paper-shadow-lg sm:p-12">
            <TapeStrip className="absolute -top-3 left-10 -rotate-6" />
            <TapeStrip className="absolute -top-3 right-10 rotate-6" />
            <div className="grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-red-pen">
                  {lang === "hi" ? "सीधी शुरुआत" : "Start With a Call or Message"}
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
                  {lang === "hi"
                    ? "बच्चे की कक्षा और विषय लिखकर भेजें"
                    : "Send your child’s class and subjects"}
                </h2>
                <p className="mt-2 text-sm text-ink/85 sm:text-base">
                  {lang === "hi"
                    ? "पंकज कुमार सीधे आगामी बैच समय या होम ट्यूशन उपलब्धता साझा करेंगे।"
                    : "Pankaj Kumar will reply with current batch timings or home tuition availability in Rohini."}
                </p>
              </div>
              <div className="flex flex-col gap-3 md:col-span-5">
                <a
                  href={closingWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 border-2 border-ink bg-ink px-6 text-sm font-bold text-paper shadow-[3px_3px_0_#D64533]"
                >
                  <MessageCircle className="h-4 w-4 text-marigold" />
                  <span>{getDemoCtaLabel(lang)}</span>
                </a>
                <a
                  href={SITE_CONFIG.phonePrimaryHref}
                  className="inline-flex h-12 items-center justify-center gap-2 border-2 border-ink bg-paper px-6 text-sm font-bold text-ink"
                >
                  <Phone className="h-4 w-4 text-red-pen" />
                  <span>Call {SITE_CONFIG.phonePrimary}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
