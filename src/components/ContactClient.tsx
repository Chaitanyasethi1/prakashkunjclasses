"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { HandUnderline, SunRayDivider } from "./SunMotif";
import { MultiStepEnquiryForm } from "./EnquiryForm";

export function ContactClient() {
  const { lang } = useLanguage();
  const waHref = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.contactPerson}, I would like to enquire about classes at ${SITE_CONFIG.name}.`
  );

  return (
    <div className="overflow-x-clip">
      <section className="bg-gradient-to-b from-sky to-sky-soft py-14 sm:py-18 paper-grain">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/75 hover:text-navy"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === "hi" ? "होम पर लौटें" : "Back to Home"}</span>
          </Link>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
            <HandUnderline>
              {lang === "hi" ? "संपर्क और पूछताछ" : "Contact & Admissions"}
            </HandUnderline>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ink/82 sm:text-lg">
            {lang === "hi"
              ? "रोहिणी सेक्टर-1 सेंटर पर बैच समय, फीस या होम ट्यूशन उपलब्धता जानने के लिए सीधे पंकज कुमार से जुड़ें।"
              : "Speak directly with Pankaj Kumar for batch timings, subject combinations, and home tuition availability in Avantika, Rohini Sector-1."}
          </p>
        </div>
      </section>

      <SunRayDivider from="sky-soft" to="cream" />

      <section className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Multi-step Form */}
            <div className="lg:col-span-7">
              <h2 className="mb-4 font-display text-2xl font-extrabold text-navy">
                {lang === "hi" ? "व्हाट्सएप पर त्वरित पूछताछ भेजें" : "Start a WhatsApp enquiry"}
              </h2>
              <MultiStepEnquiryForm />
            </div>

            {/* Direct Info */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-editorial">
                <p className="text-xs font-bold uppercase tracking-widest text-gold">
                  {SITE_CONFIG.name}
                </p>
                <p className="mt-1 font-display text-xl font-bold text-navy">
                  {SITE_CONFIG.contactPerson}
                </p>

                <div className="mt-5 space-y-4 text-sm">
                  <a
                    href={SITE_CONFIG.phonePrimaryHref}
                    className="flex items-start gap-3 rounded-2xl bg-sky-soft/75 p-3.5 transition-colors hover:bg-sky"
                  >
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
                    <div>
                      <p className="text-xs font-semibold text-muted">
                        {lang === "hi" ? "फ़ोन" : "Phone"}
                      </p>
                      <p className="font-bold text-navy">{SITE_CONFIG.phonePrimary}</p>
                    </div>
                  </a>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 rounded-2xl bg-sun/20 p-3.5 transition-colors hover:bg-sun/35"
                  >
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
                    <div>
                      <p className="text-xs font-semibold text-navy/75">Phone / WhatsApp</p>
                      <p className="font-bold text-navy">{SITE_CONFIG.phoneWhatsApp}</p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-start gap-3 rounded-2xl bg-sky-soft/75 p-3.5 transition-colors hover:bg-sky"
                  >
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
                    <div>
                      <p className="text-xs font-semibold text-muted">Email</p>
                      <p className="break-all font-bold text-navy">{SITE_CONFIG.email}</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 rounded-2xl border border-navy/10 bg-cream/70 p-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="text-xs font-semibold text-muted">
                        {lang === "hi" ? "पता" : "Address"}
                      </p>
                      <p className="font-bold text-navy">
                        {lang === "hi" ? SITE_CONFIG.address.fullHi : SITE_CONFIG.address.full}
                      </p>
                      <a
                        href={SITE_CONFIG.map.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-navy underline decoration-sun decoration-2 underline-offset-4"
                      >
                        <Navigation className="h-3.5 w-3.5" />
                        <span>{lang === "hi" ? "दिशा-निर्देश पाएँ" : "Get Directions"}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="mt-10 overflow-hidden rounded-[2rem] border-4 border-white bg-sky shadow-editorial">
            <iframe
              title="Prakash Kunj Education Institute location map — Avantika, Rohini Sector-1"
              src={SITE_CONFIG.map.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
