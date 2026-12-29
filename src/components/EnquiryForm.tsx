"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { COURSE_FINDER_OPTIONS } from "@/config/courses";
import { SITE_CONFIG, buildWhatsAppUrl, getDemoCtaLabel } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

const MODES = [
  { id: "centre", labelEn: "At Avantika Centre", labelHi: "अवंतिका सेंटर पर" },
  { id: "home", labelEn: "Home Tuition", labelHi: "होम ट्यूशन" },
  { id: "either", labelEn: "Open to Either", labelHi: "दोनों विकल्प ठीक" },
] as const;

export function MultiStepEnquiryForm({
  defaultClass = "10",
  defaultMode = "centre",
  className = "",
}: {
  defaultClass?: string;
  defaultMode?: "centre" | "home" | "either";
  className?: string;
}) {
  const { lang } = useLanguage();
  const [step, setStep] = useState<number>(1);
  const [selectedClass, setSelectedClass] = useState<string>(defaultClass);
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [selectedMode, setSelectedMode] = useState<"centre" | "home" | "either">(defaultMode);
  const [studentName, setStudentName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [error, setError] = useState<string>("");

  const classOption = useMemo(
    () => COURSE_FINDER_OPTIONS.find((c) => c.id === selectedClass) ?? COURSE_FINDER_OPTIONS[4],
    [selectedClass]
  );

  const activeSubject = classOption.subjects.includes(selectedSubject)
    ? selectedSubject
    : classOption.subjects[0];

  const handleClassChange = (id: string) => {
    setSelectedClass(id);
    const next = COURSE_FINDER_OPTIONS.find((c) => c.id === id);
    if (next) setSelectedSubject(next.subjects[0]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const cleanedName = studentName.trim();
    const cleanedPhone = phone.replace(/\D/g, "");
    if (!cleanedName) {
      setError(lang === "hi" ? "कृपया छात्र या अभिभावक का नाम लिखें।" : "Please enter student or parent name.");
      return;
    }
    if (cleanedPhone.length < 10) {
      setError(lang === "hi" ? "कृपया सही 10 अंकों का फ़ोन नंबर लिखें।" : "Please enter a valid 10-digit phone number.");
      return;
    }

    const modeLabel = MODES.find((m) => m.id === selectedMode)?.labelEn ?? selectedMode;
    const message = [
      `Hello ${SITE_CONFIG.contactPerson},`,
      `I would like to enquire about ${SITE_CONFIG.name}.`,
      `• Student / Parent: ${cleanedName}`,
      `• Phone: ${phone.trim()}`,
      `• Class: ${classOption.label}`,
      `• Subject: ${activeSubject}`,
      `• Preferred Mode: ${modeLabel}`,
    ].join("\n");

    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const stepLabels =
    lang === "hi"
      ? ["कक्षा", "विषय", "माध्यम", "संपर्क"]
      : ["Class", "Subject", "Mode", "Details"];

  return (
    <div
      className={`rounded-3xl border border-navy/10 bg-white p-6 shadow-editorial sm:p-8 ${className}`}
    >
      {/* Progress Dots */}
      <div className="mb-6 flex items-center justify-between gap-2">
        {stepLabels.map((label, idx) => {
          const n = idx + 1;
          const active = step === n;
          const done = step > n || Boolean(submittedUrl);
          return (
            <button
              key={label}
              type="button"
              onClick={() => {
                setSubmittedUrl(null);
                setStep(n);
              }}
              className="flex flex-1 flex-col items-start gap-1.5 text-left"
            >
              <span
                className={`h-1.5 w-full rounded-full transition-colors ${
                  done ? "bg-sun" : active ? "bg-navy" : "bg-navy/12"
                }`}
              />
              <span
                className={`text-[11px] font-semibold uppercase tracking-wide ${
                  active || done ? "text-navy" : "text-muted/70"
                }`}
              >
                {n}. {label}
              </span>
            </button>
          );
        })}
      </div>

      {submittedUrl ? (
        <div className="py-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-sun/25 text-navy">
            <CheckCircle2 className="h-6 w-6 text-sun-deep" />
          </div>
          <h3 className="font-display text-xl font-bold text-navy">
            {lang === "hi" ? "व्हाट्सएप संदेश तैयार है!" : "Your WhatsApp enquiry is ready!"}
          </h3>
          <p className="mt-2 text-sm text-muted">
            {lang === "hi"
              ? "यदि व्हाट्सएप स्वयं न खुला हो, तो नीचे दिए गए बटन पर टैप करें।"
              : "If WhatsApp did not open automatically, tap the button below to send your enquiry to Pankaj Kumar."}
          </p>
          <div className="mt-5 flex flex-col justify-center gap-2.5 sm:flex-row">
            <a
              href={submittedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-sun px-6 text-sm font-bold text-navy shadow-sun-glow"
            >
              <MessageCircle className="h-4 w-4" />
              {lang === "hi" ? "व्हाट्सएप खोलें" : "Open WhatsApp"}
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmittedUrl(null);
                setStep(1);
              }}
              className="inline-flex h-11 items-center justify-center rounded-full border border-navy/15 px-5 text-sm font-semibold text-navy"
            >
              {lang === "hi" ? "नई पूछताछ" : "Start another enquiry"}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="s1"
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="font-display text-lg font-bold text-navy">
                  {lang === "hi" ? "छात्र किस कक्षा में है?" : "Which class is the student in?"}
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {COURSE_FINDER_OPTIONS.map((c) => {
                    const active = selectedClass === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleClassChange(c.id)}
                        className={`rounded-2xl border px-3 py-3 text-sm font-semibold transition-all ${
                          active
                            ? "border-navy bg-navy text-sun shadow-sm"
                            : "border-navy/12 bg-cream/60 text-navy hover:border-gold"
                        }`}
                      >
                        {lang === "hi" ? c.labelHi : c.label}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="s2"
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="font-display text-lg font-bold text-navy">
                  {lang === "hi" ? "कौन से विषय चाहिए?" : "Which subject(s) do you need help with?"}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {classOption.subjects.map((sub) => {
                    const active = activeSubject === sub;
                    return (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => setSelectedSubject(sub)}
                        className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition-all ${
                          active
                            ? "border-navy bg-navy text-sun"
                            : "border-navy/12 bg-cream/60 text-navy hover:border-gold"
                        }`}
                      >
                        {sub}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="s3"
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="font-display text-lg font-bold text-navy">
                  {lang === "hi" ? "पढ़ाई का पसंदीदा माध्यम?" : "Preferred learning mode?"}
                </h3>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                  {MODES.map((m) => {
                    const active = selectedMode === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedMode(m.id)}
                        className={`rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition-all ${
                          active
                            ? "border-navy bg-navy text-sun"
                            : "border-navy/12 bg-cream/60 text-navy hover:border-gold"
                        }`}
                      >
                        {lang === "hi" ? m.labelHi : m.labelEn}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="s4"
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.22 }}
                className="space-y-4"
              >
                <h3 className="font-display text-lg font-bold text-navy">
                  {lang === "hi"
                    ? "अपना नाम व नंबर लिखें"
                    : "Your contact details"}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">
                      {lang === "hi" ? "छात्र / अभिभावक का नाम" : "Student / Parent Name"}
                    </label>
                    <input
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder={lang === "hi" ? "जैसे: आरव शर्मा" : "e.g. Aarav Sharma"}
                      className="h-11 w-full rounded-xl border border-navy/15 bg-cream/60 px-3.5 text-sm text-navy outline-none focus:border-navy focus:ring-2 focus:ring-sun/50"
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">
                      {lang === "hi" ? "फ़ोन नंबर" : "Phone Number"}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXX10"
                      className="h-11 w-full rounded-xl border border-navy/15 bg-cream/60 px-3.5 text-sm text-navy outline-none focus:border-navy focus:ring-2 focus:ring-sun/50"
                      required
                    />
                  </div>
                </div>
                <p className="rounded-xl bg-sky-soft px-3.5 py-2.5 text-xs text-navy/85">
                  <strong>{classOption.label}</strong> · {activeSubject} ·{" "}
                  {MODES.find((m) => m.id === selectedMode)?.[lang === "hi" ? "labelHi" : "labelEn"]}
                </p>
                {error && <p className="text-xs font-semibold text-red-700">{error}</p>}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-navy/15 px-4 text-sm font-semibold text-navy hover:bg-cream"
              >
                <ArrowLeft className="h-4 w-4" />
                {lang === "hi" ? "पिछला" : "Back"}
              </button>
            ) : (
              <span />
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-navy px-6 text-sm font-semibold text-cream hover:bg-navy-soft"
              >
                {lang === "hi" ? "आगे बढ़ें" : "Continue"}
                <ArrowRight className="h-4 w-4 text-sun" />
              </button>
            ) : (
              <button
                type="submit"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-sun px-6 text-sm font-bold text-navy shadow-sun-glow hover:bg-sun-light"
              >
                <MessageCircle className="h-4 w-4" />
                {lang === "hi" ? "व्हाट्सएप पर भेजें" : "Send via WhatsApp"}
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}

/**
 * Compact enquiry card placed right in the Hero section.
 */
export function QuickEnquiryCard() {
  const { lang, t } = useLanguage();
  const [selectedClass, setSelectedClass] = useState("Class X");
  const [mode, setMode] = useState("Centre (Avantika)");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, "").length < 10) {
      setError(
        lang === "hi"
          ? "कृपया नाम और 10 अंकों का फ़ोन नंबर भरें।"
          : "Please enter name and a 10-digit phone number."
      );
      return;
    }
    setError("");
    const msg = [
      `Hello ${SITE_CONFIG.contactPerson},`,
      `Quick enquiry from Prakash Kunj website:`,
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Class: ${selectedClass}`,
      `• Mode: ${mode}`,
    ].join("\n");
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-navy/10 bg-cream/95 p-5 shadow-editorial backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-bold text-navy">
            {t.hero.quickEnquiryTitle}
          </h3>
          <p className="text-xs text-muted">{t.hero.quickEnquirySub}</p>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sun/25 text-navy">
          <MessageCircle className="h-4.5 w-4.5 text-navy" />
        </span>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={lang === "hi" ? "नाम" : "Student / Parent name"}
          aria-label="Student or parent name"
          className="h-10 rounded-xl border border-navy/12 bg-white px-3 text-sm text-navy outline-none focus:border-navy focus:ring-2 focus:ring-sun/40"
        />
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder={lang === "hi" ? "फ़ोन नंबर" : "Phone number"}
          aria-label="Phone number"
          className="h-10 rounded-xl border border-navy/12 bg-white px-3 text-sm text-navy outline-none focus:border-navy focus:ring-2 focus:ring-sun/40"
        />
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          aria-label="Select class"
          className="h-10 rounded-xl border border-navy/15 bg-white pl-3 pr-8 text-sm font-medium text-navy outline-none focus:border-navy focus:ring-2 focus:ring-sun/40"
        >
          {["Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"].map(
            (c) => (
              <option key={c} value={c}>
                {c}
              </option>
            )
          )}
        </select>
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          aria-label="Preferred mode"
          className="h-10 rounded-xl border border-navy/15 bg-white pl-3 pr-8 text-sm font-medium text-navy outline-none focus:border-navy focus:ring-2 focus:ring-sun/40"
        >
          <option value="Centre (Avantika)">
            {lang === "hi" ? "सेंटर (अवंतिका)" : "Centre (Avantika)"}
          </option>
          <option value="Home Tuition">
            {lang === "hi" ? "होम ट्यूशन" : "Home Tuition"}
          </option>
        </select>
      </div>

      {error && <p className="mt-2 text-xs font-medium text-red-700">{error}</p>}

      <button
        type="submit"
        className="mt-3 flex h-10.5 w-full items-center justify-center gap-2 rounded-full bg-navy text-sm font-semibold text-cream transition-all hover:bg-navy-soft"
      >
        <MessageCircle className="h-4 w-4 text-sun" />
        <span>{getDemoCtaLabel(lang)}</span>
      </button>
    </form>
  );
}
