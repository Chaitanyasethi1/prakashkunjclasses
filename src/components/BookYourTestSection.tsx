"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { doc, getDoc } from "firebase/firestore";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { ADMISSION_TEST_CONFIG, type AdmissionTestConfig } from "@/config/addon";
import { getFirebaseDb, isFirebaseConfigured } from "@/lib/firebase/client";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import {
  ADMISSION_TEST_CLASS_GROUPS,
  admissionTestSchema,
  type AdmissionTestInput,
} from "@/lib/validation/forms";
import { useLanguage } from "./LanguageProvider";
import { RedPenUnderline } from "./NotebookMotifs";

declare global {
  interface Window {
    __pkFillingTestForm?: boolean;
  }
}

export function BookYourTestSection({
  configOverride,
}: {
  configOverride?: AdmissionTestConfig;
}) {
  const { lang } = useLanguage();
  const [liveCfg, setLiveCfg] = useState<AdmissionTestConfig>(
    configOverride ?? ADMISSION_TEST_CONFIG
  );
  const cfg = configOverride ?? liveCfg;

  useEffect(() => {
    if (configOverride || !isFirebaseConfigured()) return;
    let active = true;
    getDoc(doc(getFirebaseDb(), "settings", "admission_test"))
      .then((snap) => {
        if (!active || !snap.exists()) return;
        const d = snap.data() as Partial<AdmissionTestConfig>;
        setLiveCfg((prev) => ({
          ...prev,
          ...(typeof d.enabled === "boolean" ? { enabled: d.enabled } : {}),
          ...(d.originalPrice ? { originalPrice: d.originalPrice } : {}),
          ...(d.finalPrice ? { finalPrice: d.finalPrice } : {}),
          ...(Array.isArray(d.testDates) ? { testDates: d.testDates } : {}),
        }));
      })
      .catch(() => {
        // Fallback silently to default config
      });
    return () => {
      active = false;
    };
  }, [configOverride]);

  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [booking, setBooking] = useState<{
    refCode: string;
    fullName: string;
    phone: string;
    classGroup: string;
    mode: string;
    pincode: string;
    testDate?: string;
    saved: boolean;
    emailStatus: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    control,
    formState: { errors, isValid, isDirty },
  } = useForm<AdmissionTestInput>({
    resolver: zodResolver(admissionTestSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      phone: "",
      classGroup: "IX–X",
      mode: "Offline",
      pincode: "",
      testDate: cfg.testDates[0] ?? "",
      consent: false,
      website: "",
    },
  });

  const selectedClassGroup = useWatch({ control, name: "classGroup" });
  const selectedMode = useWatch({ control, name: "mode" });

  // Prevent AnnouncementPopup from opening while user has started filling this form
  useEffect(() => {
    if (isDirty && !booking) {
      window.__pkFillingTestForm = true;
    } else if (booking) {
      window.__pkFillingTestForm = false;
    }
    return () => {
      window.__pkFillingTestForm = false;
    };
  }, [isDirty, booking]);

  if (!cfg.enabled) return null;

  const markFormActive = () => {
    window.__pkFillingTestForm = true;
  };

  const onSubmit = async (values: AdmissionTestInput) => {
    setSubmitting(true);
    setServerError("");
    try {
      const res = await fetch("/api/test-bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        if (json.fieldErrors) {
          for (const [k, msg] of Object.entries(json.fieldErrors)) {
            setError(k as keyof AdmissionTestInput, { message: String(msg) });
          }
        }
        setServerError(json.error || "Could not complete your booking. Please check your details.");
        return;
      }
      window.__pkFillingTestForm = false;
      setBooking({
        refCode: json.refCode,
        fullName: values.fullName.trim(),
        phone: values.phone.replace(/\D/g, "").slice(-10),
        classGroup: values.classGroup,
        mode: values.mode,
        pincode: values.pincode.trim(),
        testDate: values.testDate || undefined,
        saved: Boolean(json.saved),
        emailStatus: String(json.emailStatus ?? "not_configured"),
      });
    } catch {
      setServerError(
        "Network error while booking. Your entered details are still safe — please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const chips = lang === "hi" ? cfg.chipsHi : cfg.chipsEn;

  const confirmWaHref = booking
    ? buildWhatsAppUrl(
        `Hello ${SITE_CONFIG.contactPerson}, I have booked the Admission Test 2027.\nBooking No: ${booking.refCode}\nStudent: ${booking.fullName}\nClass Group: ${booking.classGroup}\nMode: ${booking.mode}\nPincode: ${booking.pincode}${booking.testDate ? `\nPreferred Slot: ${booking.testDate}` : ""}`
      )
    : "";

  return (
    <section
      id="book-your-test"
      aria-labelledby="book-test-heading"
      className="relative scroll-mt-[72px] border-b border-slate-200 bg-[#F4F7FC]"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-11 lg:px-8 lg:py-12">
        <div className="grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* LEFT PANEL — desktop left, compact BELOW form on mobile */}
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-6">
            <span className="inline-block border border-red-pen bg-paper px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-red-pen">
              {lang === "hi" ? cfg.tagHi : cfg.tagEn}
            </span>

            <h1
              id="book-test-heading"
              className="mt-3.5 font-display text-[30px] font-bold leading-[1.08] tracking-tight text-ink sm:text-[42px] lg:text-[48px]"
            >
              {lang === "hi" ? (
                cfg.headlineHi
              ) : (
                <>
                  Apna level jaano.
                  <br />
                  <RedPenUnderline className="text-ink">Book Your Test</RedPenUnderline>
                </>
              )}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-graphite sm:text-[15.5px]">
              {lang === "hi" ? cfg.sublineHi : cfg.sublineEn}
            </p>

            {/* Clean notebook tab chips — zero fake percentages or student numbers */}
            <div className="mt-5 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center border border-ink/35 bg-paper px-3 py-1.5 font-mono text-[11.5px] font-bold text-ink"
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* Upcoming dates shown ONLY when admin sets real dates */}
            {cfg.testDates.length > 0 && (
              <div className="mt-5 border-l-4 border-brand-blue bg-paper p-3.5">
                <p className="flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-widest text-brand-blue">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {lang === "hi" ? "आगामी टेस्ट तिथियाँ" : "Upcoming Test Dates"}
                </p>
                <ul className="mt-1.5 space-y-1 text-xs font-semibold text-ink sm:text-sm">
                  {cfg.testDates.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            )}

            <p className="mt-5 flex items-center gap-2 font-mono text-xs text-ink/75">
              <Phone className="h-3.5 w-3.5 text-red-pen" />
              <span>
                {lang === "hi" ? "सवाल हो तो कॉल करें: " : "Need help? Call "}
                <a
                  href={SITE_CONFIG.phonePrimaryHref}
                  className="font-bold text-ink underline underline-offset-4 hover:text-brand-blue"
                >
                  {SITE_CONFIG.phonePrimary}
                </a>
              </span>
            </p>
          </div>

          {/* RIGHT FORM — form comes FIRST on mobile */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div
              className="relative mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg lg:mr-0"
              onFocusCapture={markFormActive}
            >
              {/* Price Ribbon */}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-ink px-4 py-3 text-paper sm:px-6">
                <h2 className="font-display text-lg font-bold tracking-tight">
                  {lang === "hi" ? "अपना टेस्ट बुक करें" : "Book Your Test"}
                </h2>
                <div className="flex items-center gap-2 font-mono text-xs font-bold sm:text-sm">
                  <span className="text-paper/60 line-through">{cfg.originalPrice}</span>
                  <span className="border border-marigold bg-marigold px-2 py-0.5 text-ink">
                    {cfg.finalPrice}
                  </span>
                </div>
              </div>

              {booking ? (
                <div className="space-y-4 p-5 sm:p-6">
                  <div className="flex items-start gap-2.5 border-l-4 border-chalkboard bg-chalkboard/10 p-3.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-chalkboard" />
                    <div>
                      <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-chalkboard">
                        Booking Number
                      </p>
                      <p className="font-mono text-lg font-bold text-ink">{booking.refCode}</p>
                    </div>
                  </div>

                  <div className="space-y-1 border border-ink/20 bg-paper-warm/70 p-3.5 text-xs text-ink sm:text-sm">
                    <p>
                      <strong>Student:</strong> {booking.fullName} (+91 {booking.phone})
                    </p>
                    <p>
                      <strong>Class Group:</strong> {booking.classGroup} · {booking.mode}
                    </p>
                    <p>
                      <strong>Pincode:</strong> {booking.pincode}
                    </p>
                    {booking.testDate && (
                      <p>
                        <strong>Preferred Slot:</strong> {booking.testDate}
                      </p>
                    )}
                  </div>

                  {!booking.saved && (
                    <p className="border-l-4 border-marigold bg-sticky/70 p-2.5 text-[11.5px] leading-relaxed text-ink">
                      Note: Live database sync is not active yet, so please tap{" "}
                      <strong>Confirm on WhatsApp</strong> below to share your booking number
                      directly with Pankaj Kumar.
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={confirmWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 flex-1 items-center justify-center gap-2 border-2 border-ink bg-marigold px-4 text-sm font-bold text-ink shadow-[2px_2px_0_#061B3A] hover:-translate-y-0.5"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirm on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setBooking(null);
                        reset();
                      }}
                      className="inline-flex h-11 items-center border-2 border-ink bg-paper px-4 text-xs font-bold text-ink hover:bg-paper-warm"
                    >
                      Book Another
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-3.5 p-4 sm:p-6"
                >
                  {/* Honeypot field */}
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    {...register("website")}
                    className="sr-only"
                  />

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="bt-name"
                        className="mb-1 block text-xs font-bold text-ink"
                      >
                        Student&apos;s Full Name *
                      </label>
                      <input
                        id="bt-name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Aarav Sharma"
                        {...register("fullName")}
                        className="h-10 w-full border border-ink/40 bg-white px-3 text-sm text-ink outline-none focus:border-ink focus:ring-1 focus:ring-brand-blue"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-[11px] font-semibold text-red-pen">
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="bt-phone"
                        className="mb-1 block text-xs font-bold text-ink"
                      >
                        10-Digit Mobile Number *
                      </label>
                      <input
                        id="bt-phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={13}
                        autoComplete="tel"
                        placeholder="98XXXXXXXX"
                        {...register("phone")}
                        className="h-10 w-full border border-ink/40 bg-white px-3 text-sm text-ink outline-none focus:border-ink focus:ring-1 focus:ring-brand-blue"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-[11px] font-semibold text-red-pen">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Class Group selector */}
                  <div>
                    <p className="mb-1.5 text-xs font-bold text-ink">Class Group *</p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {ADMISSION_TEST_CLASS_GROUPS.map((grp) => {
                        const active = selectedClassGroup === grp;
                        return (
                          <button
                            key={grp}
                            type="button"
                            onClick={() => {
                              markFormActive();
                              setValue("classGroup", grp, {
                                shouldValidate: true,
                                shouldDirty: true,
                              });
                            }}
                            className={`h-9 border px-2 font-mono text-[11.5px] font-bold transition-colors ${
                              active
                                ? "border-ink bg-ink text-paper shadow-[2px_2px_0_#FFB000]"
                                : "border-ink/30 bg-white text-ink hover:border-ink hover:bg-sticky/50"
                            }`}
                          >
                            {grp}
                          </button>
                        );
                      })}
                    </div>
                    {errors.classGroup && (
                      <p className="mt-1 text-[11px] font-semibold text-red-pen">
                        {errors.classGroup.message}
                      </p>
                    )}
                  </div>

                  {/* Test Mode + Pincode */}
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <p className="mb-1.5 text-xs font-bold text-ink">Test Mode *</p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {cfg.modes.map((m) => {
                          const active = selectedMode === m;
                          return (
                            <button
                              key={m}
                              type="button"
                              onClick={() => {
                                markFormActive();
                                setValue("mode", m, {
                                  shouldValidate: true,
                                  shouldDirty: true,
                                });
                              }}
                              className={`h-10 border text-xs font-bold transition-colors ${
                                active
                                  ? "border-ink bg-marigold text-ink shadow-[2px_2px_0_#061B3A]"
                                  : "border-ink/30 bg-white text-ink hover:border-ink"
                              }`}
                            >
                              {m}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="bt-pincode"
                        className="mb-1.5 block text-xs font-bold text-ink"
                      >
                        6-Digit Pincode *
                      </label>
                      <input
                        id="bt-pincode"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        placeholder="110085"
                        {...register("pincode")}
                        className="h-10 w-full border border-ink/40 bg-white px-3 text-sm text-ink outline-none focus:border-ink focus:ring-1 focus:ring-brand-blue"
                      />
                      {errors.pincode && (
                        <p className="mt-1 text-[11px] font-semibold text-red-pen">
                          {errors.pincode.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Optional test date picker if admin configured real dates */}
                  {cfg.testDates.length > 0 && (
                    <div>
                      <label
                        htmlFor="bt-date"
                        className="mb-1 block text-xs font-bold text-ink"
                      >
                        Preferred Test Date
                      </label>
                      <select
                        id="bt-date"
                        {...register("testDate")}
                        className="h-10 w-full border border-ink/40 bg-white px-3 text-sm text-ink outline-none focus:border-ink"
                      >
                        {cfg.testDates.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Parent consent + Terms link */}
                  <div>
                    <label className="flex items-start gap-2 text-[11.5px] leading-snug text-ink">
                      <input
                        type="checkbox"
                        {...register("consent")}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#061B3A]"
                      />
                      <span>
                        Parent / guardian consent: I agree to share these details for scheduling
                        the Admission Test and accept the{" "}
                        <Link
                          href="/terms"
                          className="font-semibold text-brand-blue underline underline-offset-2"
                        >
                          Terms
                        </Link>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="mt-1 text-[11px] font-semibold text-red-pen">
                        {errors.consent.message}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <p
                      role="alert"
                      className="border-l-4 border-red-pen bg-red-pen/10 p-2.5 text-xs font-semibold text-red-pen"
                    >
                      {serverError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={!isValid || submitting}
                    className="h-11 w-full border-2 border-ink bg-marigold text-sm font-bold text-ink shadow-[3px_3px_0_#061B3A] transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:translate-y-0 disabled:border-ink/30 disabled:bg-paper-warm disabled:text-ink/45 disabled:shadow-none"
                  >
                    {submitting
                      ? "Booking…"
                      : lang === "hi"
                        ? cfg.ctaLabelHi
                        : cfg.ctaLabelEn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
