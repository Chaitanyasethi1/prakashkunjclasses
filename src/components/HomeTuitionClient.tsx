"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Home, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { ChalkDoodles, HandUnderline, SunRayDivider } from "./SunMotif";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";
import { MultiStepEnquiryForm } from "./EnquiryForm";

export function HomeTuitionClient() {
  const { lang } = useLanguage();
  const waHref = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.contactPerson}, I would like to check home tuition availability in Rohini.`
  );

  const cards =
    lang === "hi"
      ? [
          { title: "कक्षा 6 – 8 (सभी विषय)", body: "गणित, विज्ञान, अंग्रेज़ी, सामाजिक विज्ञान और हिन्दी में नियमित होमवर्क व आधारभूत समझ।" },
          { title: "कक्षा 9 – 10 (गणित व विज्ञान)", body: "NCERT अध्याय, आरेख, न्यूमेरिकल्स और बोर्ड परीक्षा उत्तर-लेखन की केंद्रित तैयारी।" },
          { title: "कक्षा 11 – 12 (गणित, विज्ञान, अकाउंट्स)", body: "सीनियर सेकेंडरी विषयों में व्यक्तिगत गति के साथ स्पष्ट अवधारणा व अभ्यास।" },
        ]
      : [
          { title: "Class VI – VIII (All Subjects)", body: "Consistent support across Maths, Science, English, Social Science, and Hindi with steady homework habits." },
          { title: "Class IX – X (Maths & Science)", body: "Focused NCERT clarity, labelled diagrams, numericals, and board-style step-marking practice." },
          { title: "Class XI – XII (Maths, Science & Accounts)", body: "Personalised pacing for senior secondary problem solving, working notes, and exam readiness." },
        ];

  return (
    <div className="overflow-x-clip">
      <section className="relative bg-gradient-to-b from-cream via-[#FFF6E0] to-sky py-14 sm:py-20 paper-grain">
        <ChalkDoodles tone="dark" className="absolute inset-0 z-0" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/75 hover:text-navy"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === "hi" ? "होम पर लौटें" : "Back to Home"}</span>
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-sun">
                <Home className="h-3.5 w-3.5" />
                {lang === "hi" ? "होम ट्यूशन · रोहिणी" : "Home Tuition · Rohini"}
              </span>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-navy sm:text-5xl">
                {lang === "hi" ? (
                  <>
                    घर पर शांत माहौल में{" "}
                    <HandUnderline>व्यक्तिगत मार्गदर्शन</HandUnderline>
                  </>
                ) : (
                  <>
                    Personalised tuition at your{" "}
                    <HandUnderline>own study table</HandUnderline>
                  </>
                )}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-ink/82 sm:text-lg">
                {lang === "hi"
                  ? "सेंटर कक्षाओं के साथ-साथ प्रकाश कुंज एजुकेशन इंस्टीट्यूट रोहिणी में होम ट्यूशन भी उपलब्ध कराता है — छात्र की गति और स्कूल समय-सारणी के अनुसार।"
                  : "Alongside our centre at C-185, Avantika, Rohini Sector-1, Prakash Kunj Education Institute also offers home tuition tailored to the student's pace and school schedule."}
              </p>

              <ul className="mt-6 space-y-2.5 text-sm font-medium text-ink">
                {(lang === "hi"
                  ? [
                      "रोहिणी में स्थान व समय की उपलब्धता के अनुसार स्लॉट",
                      "माता-पिता के साथ सीधी बातचीत और स्पष्ट समन्वय",
                      "बिना किसी छुपे शुल्क दावे के सीधे कॉल/व्हाट्सएप पर जानकारी",
                    ]
                  : [
                      "Available across nearby Rohini sectors based on schedule",
                      "Direct coordination with Pankaj Kumar for timings & subjects",
                      "Call or WhatsApp directly to check current fee & slot availability",
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sun text-navy">
                      <Check className="h-3.5 w-3.5 stroke-[2.6]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-sun px-7 text-sm font-bold text-navy shadow-sun-glow hover:bg-sun-light"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{lang === "hi" ? "स्लॉट की पुष्टि करें" : "Check Availability on WhatsApp"}</span>
                </a>
                <a
                  href={SITE_CONFIG.phonePrimaryHref}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-navy/20 bg-white px-6 text-sm font-semibold text-navy hover:border-navy"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  <span>{SITE_CONFIG.phonePrimary}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-editorial-lg">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/home-tuition.jpg"
                    alt="Illustrated tutor guiding a student during a home tuition session"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="mt-2.5 text-center text-[11px] text-muted">
                {lang === "hi" ? "मौलिक चित्रण" : "Original illustration"} · Home Tuition in Rohini
              </p>
            </div>
          </div>
        </div>
      </section>

      <SunRayDivider from="sky" to="cream" />

      <section className="bg-cream py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
              {lang === "hi" ? "उपलब्ध कक्षाएँ और विषय" : "Classes & Subjects"}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
              {lang === "hi"
                ? "होम ट्यूशन में क्या शामिल है"
                : "Support tailored to each class level"}
            </h2>
          </Reveal>

          <StaggerGrid className="mt-8 grid gap-5 md:grid-cols-3">
            {cards.map((card, i) => (
              <StaggerItem key={card.title}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-navy/10 bg-white p-6 shadow-editorial">
                  <div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-xs font-bold text-sun">
                      0{i + 1}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-navy">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{card.body}</p>
                  </div>
                  <Link
                    href={
                      i === 0
                        ? "/courses/class-6-8"
                        : i === 1
                          ? "/courses/class-9-10"
                          : "/courses/class-11-12"
                    }
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-sun-deep"
                  >
                    <span>{lang === "hi" ? "पाठ्यक्रम देखें" : "View syllabus"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-sky-soft py-16 sm:py-22">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
              {lang === "hi" ? "पूछताछ करें" : "Request Home Tuition"}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
              {lang === "hi"
                ? "अपनी कक्षा और विषय साझा करें"
                : "Share your class & subject details"}
            </h2>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-muted">
              <MapPin className="h-4 w-4 text-gold" />
              Serving Avantika & nearby sectors of Rohini, Delhi
            </p>
          </div>
          <MultiStepEnquiryForm defaultMode="home" />
        </div>
      </section>
    </div>
  );
}
