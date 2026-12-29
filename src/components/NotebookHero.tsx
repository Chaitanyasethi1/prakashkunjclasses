"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone, RotateCcw } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl, getDemoCtaLabel } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { IntroGate } from "./IntroGate";
import {
  NotebookDateBox,
  RedPenCircle,
  RedPenTick,
  TapeStrip,
} from "./NotebookMotifs";

const HeroNotebookAccent3D = dynamic(() => import("./HeroNotebookAccent3D"), {
  ssr: false,
});

function canRenderHero3D(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  if (nav.connection?.saveData) return false;
  if (nav.connection?.effectiveType && /2g/.test(nav.connection.effectiveType)) return false;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) return false;
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function NotebookHero() {
  const { lang } = useLanguage();
  const [enable3D, setEnable3D] = useState(false);
  const [forceReplay, setForceReplay] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    // Defer client state updates past initial commit so headline & Call never wait
    const id = window.requestAnimationFrame(() => {
      if (params.get("intro") === "1") {
        setForceReplay(true);
      }
      if (canRenderHero3D()) {
        setEnable3D(true);
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const demoWaUrl = buildWhatsAppUrl(
    lang === "hi"
      ? "नमस्ते पंकज सर, मुझे प्रकाश कुंज एजुकेशन इंस्टीट्यूट की कक्षाओं के बारे में बात करनी है।"
      : "Hello Pankaj Sir, I would like to ask about classes at Prakash Kunj Education Institute."
  );

  const indexRows =
    lang === "hi"
      ? [
          { cls: "कक्षा 6 – 8", note: "सभी विषय (NCERT)", href: "/courses/class-6-8" },
          { cls: "कक्षा 9 – 10", note: "गणित और विज्ञान", href: "/courses/class-9-10" },
          { cls: "कक्षा 11 – 12", note: "गणित, विज्ञान और अकाउंट्स", href: "/courses/class-11-12" },
          { cls: "होम ट्यूशन", note: "रोहिणी में उपलब्ध", href: "/home-tuition" },
        ]
      : [
          { cls: "Class VI – VIII", note: "All subjects", href: "/courses/class-6-8" },
          { cls: "Class IX – X", note: "Maths & Science", href: "/courses/class-9-10" },
          { cls: "Class XI – XII", note: "Maths, Science & Accounts", href: "/courses/class-11-12" },
          { cls: "Home Tuition", note: "Available in Rohini", href: "/home-tuition" },
        ];

  return (
    <>
      <IntroGate
        forceShow={forceReplay}
        onDone={() => setForceReplay(false)}
      />

      <section className="relative overflow-hidden border-b-2 border-ink/85 ruled-paper paper-fiber">
        {/* Authentic vertical double red margin line on the left of the notebook page */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-5 hidden border-l border-margin-red/40 sm:left-9 sm:block md:left-14 lg:left-[calc(max(1rem,50%-41rem))]"
        >
          <span className="absolute inset-y-0 left-[4px] border-l border-margin-red/25" />
        </div>

        {/* Faint spiral / staple crease hints on far left on wide screens */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden xl:flex flex-col justify-between py-14 absolute inset-y-0 left-3"
        >
          {Array.from({ length: 7 }).map((_, i) => (
            <span
              key={i}
              className="h-3.5 w-3.5 rounded-full border border-ink/18 bg-paper-edge/65 shadow-inner"
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-8 sm:pt-9 sm:pb-16 lg:pl-16 lg:pr-8 lg:pt-10 lg:pb-18">
          {/* Top Notebook Register Header Row */}
          <div className="flex items-center justify-between gap-2.5 border-b border-margin-red/50 pb-3.5 sm:gap-4 sm:pb-4">
            <span className="inline-block min-w-0 border-l-[3px] border-margin-red pl-2.5 font-mono text-[10.5px] font-semibold uppercase leading-snug tracking-[0.08em] text-ink sm:text-[11px] sm:tracking-[0.12em]">
              {lang === "hi"
                ? "C-185, अवंतिका · रोहिणी सेक्टर-1"
                : "C-185, Avantika · Rohini Sec-1, Delhi"}
            </span>
            <NotebookDateBox
              label={lang === "hi" ? "रोहिणी Sec-1" : "Rohini Sec-1"}
              pageNo="01"
            />
          </div>

          {/* Asymmetric Editorial Grid */}
          <div className="mt-7 grid items-start gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-10">
            {/* LEFT COLUMN: Serif Headline + Plain Teacher Copy + Direct Actions + Subject Index */}
            <div className="min-w-0 lg:col-span-7">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-red-pen sm:text-xs sm:tracking-[0.16em]">
                {lang === "hi"
                  ? "पंकज कुमार · कक्षा 6 से 12"
                  : "With Pankaj Kumar · Classes VI–XII"}
              </p>

              <h1 className="mt-3 font-display text-[42px] font-bold leading-[1.06] tracking-[-0.02em] text-ink-deep sm:text-[56px] lg:text-[64px]">
                {lang === "hi" ? (
                  <>
                    बुनियाद साफ़ हो तो,
                    <br />
                    इम्तिहान <RedPenCircle>आसान</RedPenCircle> लगता है।
                  </>
                ) : (
                  <>
                    Strong basics.
                    <br />
                    <RedPenCircle>Confident</RedPenCircle>{" "}
                    <em className="font-semibold italic text-chalkboard">exams.</em>
                  </>
                )}
              </h1>

              {/* Short, specific, local-teacher copy */}
              <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.7] text-ink/90 sm:text-[17.5px]">
                {lang === "hi"
                  ? "गणित, विज्ञान और अकाउंट्स — रटवाकर नहीं, कॉपी पर कदम-दर-कदम हल करवाकर। हर बच्चे का सवाल उसी दिन साफ होता है, अगले अध्याय से पहले।"
                  : "Maths, Science and Accounts taught step by step on paper, not rushed off slides. Doubts are cleared before we move to the next chapter — right here in Avantika, or at your home in Rohini."}
              </p>

              {/* Direct Call & WhatsApp CTAs — visible immediately, zero wait for 3D */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={SITE_CONFIG.phonePrimaryHref}
                  className="inline-flex h-12 items-center gap-2.5 border-2 border-ink-deep bg-ink-deep px-6 text-sm font-bold text-paper shadow-[4px_4px_0_#E8920C] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Phone className="h-4 w-4 text-marigold-light" />
                  <span>Call {SITE_CONFIG.phonePrimary}</span>
                </a>

                <a
                  href={demoWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 border-2 border-ink-deep bg-marigold px-6 text-sm font-bold text-ink-deep shadow-[4px_4px_0_#0E203D] transition-transform hover:-translate-y-0.5 hover:bg-marigold-light active:translate-y-0"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{getDemoCtaLabel(lang)}</span>
                </a>

                <a
                  href="#courses"
                  className="inline-flex items-center gap-1.5 border-b border-margin-red py-1 font-display text-sm font-semibold italic text-ink-deep hover:text-margin-red"
                >
                  <span>{lang === "hi" ? "अध्याय सूची देखें" : "See chapters & batches"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Notebook Register Index Strip (replaces floating chips / rounded cards) */}
              <div className="mt-9 max-w-xl border-t-2 border-ink/80">
                <div className="divide-y divide-ink/20 border-b border-ink/40">
                  {indexRows.map((row) => (
                    <Link
                      key={row.cls}
                      href={row.href}
                      className="group flex items-center justify-between gap-4 py-2.5 transition-colors hover:bg-sticky/50 px-1"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <RedPenTick className="h-4 w-4 shrink-0" />
                        <span className="font-display text-[15px] font-bold text-ink-deep">
                          {row.cls}
                        </span>
                        <span className="hidden text-ink/40 sm:inline">—</span>
                        <span className="truncate text-sm text-graphite">{row.note}</span>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-margin-red transition-transform group-hover:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Taped Sketch Sheet holding the subtle 3D Notebook + Sticky Note */}
            <div className="relative min-w-0 lg:col-span-5 lg:pt-2">
              <div className="relative mx-auto max-w-[440px]">
                {/* Masking tape strips holding the pinned sheet */}
                <TapeStrip className="absolute -top-3 left-7 z-20 -rotate-12" />
                <TapeStrip className="absolute -top-2.5 right-7 z-20 rotate-12" />

                {/* Taped cream-paper canvas frame (subtle 3D lives inside!) */}
                <div className="relative border-2 border-ink/80 bg-[#F6EBD8] p-2.5 paper-shadow-lg sm:p-3">
                  <div className="relative aspect-[4/3] w-full overflow-hidden border border-ink/25 bg-gradient-to-b from-[#F5DEC4] to-[#EED3B3]">
                    {/* Fast fallback still image — visible immediately while 3D loads or on slow phones */}
                    <Image
                      src="/images/dawn-notebook-still.jpg"
                      alt="Stack of school books and an open ruled notebook at dawn"
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 440px"
                      className={`object-cover object-center transition-opacity duration-500 ${
                        enable3D ? "opacity-[0.18]" : "opacity-100"
                      }`}
                    />

                    {/* Subtle pointer- and scroll-reactive 3D notebook desk piece */}
                    {enable3D && (
                      <div className="absolute inset-0">
                        <HeroNotebookAccent3D />
                      </div>
                    )}
                  </div>

                  {/* Crisp caption bar along bottom of pinned sheet */}
                  <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                    <span className="font-mono text-[10.5px] uppercase tracking-wider text-ink/75">
                      {enable3D
                        ? lang === "hi"
                          ? "माउस घुमाएँ · स्क्रॉल करें"
                          : "Move cursor · Scroll gently"
                        : lang === "hi"
                          ? "प्रकाश कुंज · रोहिणी"
                          : "Prakash Kunj · Dawn sketch"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setForceReplay(true)}
                      className="inline-flex items-center gap-1 border-b border-margin-red/70 font-mono text-[10.5px] font-semibold text-margin-red hover:text-ink-deep"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>{lang === "hi" ? "3D ओपनिंग देखें" : "Replay 3D intro"}</span>
                    </button>
                  </div>
                </div>

                {/* Tactile Yellow Sticky Note tucked cleanly beneath the pinned sheet (zero overlap!) */}
                <div className="relative z-10 mt-6 ml-auto w-full max-w-[300px] -rotate-1 sticky-note border border-[#DCCE7A] px-4 py-3.5 sm:mr-2">
                  <TapeStrip className="absolute -top-3 left-1/2 h-4 w-14 -translate-x-1/2 rotate-2" />
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-margin-red">
                    {lang === "hi" ? "सीधी बात" : "Direct note"}
                  </p>
                  <p className="mt-1 font-display text-[15px] font-bold leading-snug text-ink-deep">
                    {SITE_CONFIG.contactPerson}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink/85">
                    {lang === "hi"
                      ? "बैच समय और फीस के लिए सीधे कॉल या व्हाट्सएप करें:"
                      : "For current batch timings & fees, call or WhatsApp directly:"}
                  </p>
                  <p className="mt-1.5 font-mono text-xs font-bold text-ink-deep">
                    {SITE_CONFIG.phoneWhatsApp} (WA)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
