"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, HeartHandshake, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { ChalkDoodles, HandUnderline, SunRayDivider } from "./SunMotif";
import { Reveal } from "./MotionPrimitives";

export function AboutClient() {
  const { lang } = useLanguage();
  const waHref = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.contactPerson}, I would like to know more about ${SITE_CONFIG.name}.`
  );

  const values =
    lang === "hi"
      ? [
          {
            icon: Sparkles,
            title: "बुनियाद पर स्पष्ट ध्यान",
            body: "हम तेज़ रटने के बजाय अवधारणा समझने और नियमित अभ्यास को प्राथमिकता देते हैं।",
          },
          {
            icon: HeartHandshake,
            title: "सीधा व्यक्तिगत संपर्क",
            body: "कोई कॉल-सेंटर नहीं — अभिभावक सीधे पंकज कुमार से फ़ोन, व्हाट्सएप या सेंटर पर बात कर सकते हैं।",
          },
          {
            icon: ShieldCheck,
            title: "पूर्ण ईमानदारी और पारदर्शिता",
            body: "हम कोई काल्पनिक रेटिंग, नकली टॉपर दावे या स्टॉक क्लासरूम फ़ोटो नहीं दिखाते।",
          },
        ]
      : [
          {
            icon: Sparkles,
            title: "Concept-first teaching",
            body: "We prioritise understanding the logic behind chapters and steady daily practice over rushed memorisation.",
          },
          {
            icon: HeartHandshake,
            title: "Direct educator contact",
            body: "No call-centre layers — parents speak directly with Pankaj Kumar by phone, WhatsApp, or in person at Avantika.",
          },
          {
            icon: ShieldCheck,
            title: "Honest representation",
            body: "We deliberately avoid fabricated scores, ratings, testimonials, or stock photos disguised as our classroom.",
          },
        ];

  return (
    <div className="overflow-x-clip">
      <section className="relative bg-navy py-14 text-cream paper-grain-dark sm:py-20">
        <ChalkDoodles tone="light" className="absolute inset-0 z-0" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sun hover:text-sun-light"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === "hi" ? "होम पर लौटें" : "Back to Home"}</span>
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex rounded-full bg-sun/20 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-sun">
                {lang === "hi" ? "हमारे बारे में" : "About Prakash Kunj"}
              </span>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
                {lang === "hi" ? (
                  <>
                    अवंतिका, रोहिणी सेक्टर-1 में{" "}
                    <HandUnderline>सरल और विश्वसनीय शिक्षा</HandUnderline>
                  </>
                ) : (
                  <>
                    Warm, local guidance in{" "}
                    <HandUnderline>Rohini Sector-1</HandUnderline>
                  </>
                )}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/82 sm:text-lg">
                {lang === "hi"
                  ? "प्रकाश कुंज एजुकेशन इंस्टीट्यूट कक्षा 6–8 (सभी विषय), कक्षा 9–10 (गणित व विज्ञान) और कक्षा 11–12 (गणित, विज्ञान व अकाउंट्स) के लिए अवधारणा-आधारित कोचिंग और होम ट्यूशन प्रदान करता है।"
                  : "Prakash Kunj Education Institute provides concept-first coaching and home tuition for Classes VI–VIII (all subjects), Class IX–X (Maths and Science), and Class XI–XII (Maths, Science, and Accounts)."}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-sun px-6 text-sm font-bold text-navy shadow-sun-glow"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{lang === "hi" ? "पंकज कुमार से संपर्क करें" : "Message Pankaj Kumar"}</span>
                </a>
                <a
                  href={SITE_CONFIG.phonePrimaryHref}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-cream/30 px-6 text-sm font-semibold text-cream hover:bg-cream/10"
                >
                  <Phone className="h-4 w-4 text-sun" />
                  <span>{SITE_CONFIG.phonePrimary}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[330px] overflow-hidden rounded-[2rem] border-2 border-sun/55 shadow-editorial-lg">
                <div className="relative aspect-square w-full">
                  <Image
                    src="/images/teacher-portrait.jpg"
                    alt="Illustrated portrait placeholder representing Pankaj Kumar"
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 330px"
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="mt-3 max-w-xs text-center text-[11px] text-cream/65">
                {lang === "hi"
                  ? "पंकज कुमार का प्रतीकात्मक चित्रण — वास्तविक फ़ोटो बाद में जोड़ा जाएगा।"
                  : "Illustrated portrait placeholder for Pankaj Kumar — real photograph will be added once provided."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <SunRayDivider from="navy" to="cream" />

      <section className="bg-cream py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title}>
                  <div className="flex h-full flex-col rounded-3xl border border-navy/10 bg-white p-7 shadow-editorial">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky text-navy">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h2 className="mt-4 font-display text-xl font-bold text-navy">{v.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{v.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 rounded-[2rem] border border-gold/40 bg-sky-soft p-7 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gold">
                  <MapPin className="h-3.5 w-3.5" />
                  {SITE_CONFIG.address.full}
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-navy sm:text-3xl">
                  {lang === "hi"
                    ? "कोर्स, समय और उपलब्धता के लिए सीधे मिलें"
                    : "Explore courses or visit us in Avantika"}
                </h2>
                <p className="mt-2 text-sm text-ink/80">
                  {lang === "hi"
                    ? "शिक्षक योग्यता, बैच समय और फीस जैसी जानकारियाँ यहाँ काल्पनिक रूप से नहीं लिखी गई हैं — कृपया सटीक जानकारी के लिए सीधे पंकज कुमार से संपर्क करें।"
                    : "We do not list unverified details such as fees, batch sizes, or years of experience on this site. Please contact Pankaj Kumar directly for accurate, current information."}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/study-corner"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-navy px-6 text-sm font-bold text-cream"
                >
                  <span>{lang === "hi" ? "स्टडी कॉर्नर" : "Study Corner"}</span>
                  <ArrowRight className="h-4 w-4 text-sun" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-navy/20 bg-white px-6 text-sm font-semibold text-navy"
                >
                  <span>{lang === "hi" ? "संपर्क पेज" : "Contact Us"}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
