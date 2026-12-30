"use client";

import React from "react";
import Link from "next/link";
import {
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  Home,
  Video,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function LearnModesStrip() {
  const { lang } = useLanguage();

  const items =
    lang === "hi"
      ? [
          {
            title: "क्लासरूम बैच",
            desc: "अवंतिका सेंटर पर सीधी ऑफ़लाइन पढ़ाई",
            href: "/courses/class-9-10",
            icon: BookOpen,
            accent: "text-brand-blue",
          },
          {
            title: "होम ट्यूशन",
            desc: "घर पर 1-टू-1 व्यक्तिगत मार्गदर्शन",
            href: "/home-tuition",
            icon: Home,
            accent: "text-chalkboard",
          },
          {
            title: "ऑनलाइन कक्षाएँ",
            desc: "ऑनलाइन रजिस्ट्रेशन और लाइव मार्गदर्शन",
            href: "/signup",
            icon: Video,
            accent: "text-red-pen",
          },
          {
            title: "एडमिशन टेस्ट व अभ्यास",
            desc: "निःशुल्क टेस्ट, क्विज़ और फ़ॉर्मूला शीट",
            href: "/#book-your-test",
            icon: ClipboardCheck,
            accent: "text-ink",
          },
        ]
      : [
          {
            title: "Classroom Batches",
            desc: "Focused offline learning in Avantika",
            href: "/courses/class-9-10",
            icon: BookOpen,
            accent: "text-brand-blue",
          },
          {
            title: "Home Tuition",
            desc: "1-to-1 guidance across Rohini",
            href: "/home-tuition",
            icon: Home,
            accent: "text-chalkboard",
          },
          {
            title: "Online Classes",
            desc: "Structured live guidance & registration",
            href: "/signup",
            icon: Video,
            accent: "text-red-pen",
          },
          {
            title: "Test & Practice",
            desc: "Free diagnostic test & Study Corner",
            href: "/#book-your-test",
            icon: ClipboardCheck,
            accent: "text-ink",
          },
        ];

  return (
    <section
      aria-labelledby="learn-modes-heading"
      className="border-b border-slate-200 bg-[#F4F7FC] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/15 px-5 py-4 sm:px-7">
            <h2
              id="learn-modes-heading"
              className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl"
            >
              {lang === "hi" ? (
                <>
                  अपनी पढ़ाई का <span className="text-brand-blue">तरीका चुनें</span>
                </>
              ) : (
                <>
                  Choose how you <span className="text-brand-blue">learn best</span>
                </>
              )}
            </h2>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-graphite">
              {lang === "hi" ? "कक्षा VI–XII · रोहिणी सेक्टर-1" : "Classes VI–XII · Rohini Sec-1"}
            </span>
          </div>

          <div className="grid divide-y divide-ink/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {items.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`group flex items-center justify-between gap-3 px-5 py-5 transition-colors hover:bg-sticky/55 sm:px-6 ${
                    idx < 2 ? "sm:border-b sm:border-ink/15 lg:border-b-0" : ""
                  } ${idx % 2 === 1 ? "sm:border-l sm:border-ink/15 lg:border-l-0" : ""}`}
                >
                  <div className="min-w-0">
                    <Icon className={`h-6 w-6 stroke-[1.9] ${item.accent}`} aria-hidden="true" />
                    <p className="mt-3 font-display text-base font-bold text-ink group-hover:text-brand-blue">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-graphite">
                      {item.desc}
                    </p>
                  </div>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-ink/45 transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
