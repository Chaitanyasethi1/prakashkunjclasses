"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, MessageCircle } from "lucide-react";
import {
  writeToUsSchema,
  type WriteToUsInput,
} from "@/lib/validation/forms";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

type ApiResponse = {
  ok: boolean;
  refCode?: string;
  saved?: boolean;
  emailStatus?: "sent" | "pending_retry" | "not_configured";
  error?: string;
  fieldErrors?: Record<string, string>;
};

export function WriteToUsForm() {
  const { lang } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [result, setResult] = useState<{
    refCode: string;
    saved: boolean;
    emailStatus: string;
    waUrl: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
    getValues,
  } = useForm<WriteToUsInput>({
    resolver: zodResolver(writeToUsSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      className: "Class X",
      subject: "Batch timings & availability",
      message: "",
      consent: false,
      website: "",
    },
  });

  const onSubmit = async (values: WriteToUsInput) => {
    if (submitting) return;
    setSubmitting(true);
    setServerError("");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as ApiResponse;

      if (!res.ok || !data.ok || !data.refCode) {
        if (data.fieldErrors) {
          Object.entries(data.fieldErrors).forEach(([k, msg]) => {
            if (k in values) {
              setError(k as keyof WriteToUsInput, { message: msg });
            }
          });
        }
        setServerError(data.error ?? "Could not submit your query. Please try again.");
        return;
      }

      const waMsg = [
        `Hello ${SITE_CONFIG.contactPerson},`,
        `Query Ref: ${data.refCode}`,
        `Name: ${values.name}`,
        `Phone: ${values.phone}`,
        `Class: ${values.className}`,
        `Topic: ${values.subject}`,
        `Message: ${values.message}`,
      ].join("\n");

      setResult({
        refCode: data.refCode,
        saved: Boolean(data.saved),
        emailStatus: data.emailStatus ?? "not_configured",
        waUrl: buildWhatsAppUrl(waMsg),
      });
    } catch {
      setServerError(
        "Network error — your entered details are still here. Please try again or use WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    const vals = getValues();
    return (
      <div className="border-2 border-ink bg-paper p-6 paper-shadow sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-chalkboard" />
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-chalkboard">
              Query Reference Generated
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-ink">
              Reference: {result.refCode}
            </h3>
            <p className="mt-2 text-sm text-graphite">
              Thank you, <strong className="text-ink">{vals.name}</strong>.{" "}
              {result.saved
                ? "Your query has been saved to our database."
                : "Database security rules are not enabled yet on Firebase, so please tap WhatsApp below to send it directly to Pankaj Kumar."}
            </p>
            {result.emailStatus !== "sent" && (
              <p className="mt-2 border-l-4 border-marigold bg-sticky/70 p-2.5 text-xs text-ink">
                Email notification status: <strong>{result.emailStatus}</strong> (requires verified
                Resend domain + API key on server). You can also send this query right now on
                WhatsApp:
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={result.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 border-2 border-ink bg-marigold px-5 text-sm font-bold text-ink shadow-[2px_2px_0_#061B3A]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setResult(null)}
                className="inline-flex h-11 items-center border-2 border-ink bg-paper px-4 text-sm font-semibold text-ink"
              >
                Write another query
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      id="write-to-us"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4 border-2 border-ink bg-paper p-6 paper-shadow sm:p-8"
    >
      {/* Hidden honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="wtu-website">Website</label>
        <input id="wtu-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="wtu-name" className="mb-1 block text-xs font-bold text-ink">
            {lang === "hi" ? "नाम *" : "Name *"}
          </label>
          <input
            id="wtu-name"
            type="text"
            {...register("name")}
            placeholder="Parent or student name"
            className="h-11 w-full border border-ink/35 bg-white px-3 text-sm text-ink outline-none focus:border-ink"
          />
          {errors.name && <p className="mt-1 text-xs font-semibold text-red-pen">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="wtu-phone" className="mb-1 block text-xs font-bold text-ink">
            {lang === "hi" ? "10 अंकों का मोबाइल *" : "Mobile Number (India) *"}
          </label>
          <input
            id="wtu-phone"
            type="tel"
            inputMode="numeric"
            {...register("phone")}
            placeholder="98XXXXXXXX"
            className="h-11 w-full border border-ink/35 bg-white px-3 text-sm text-ink outline-none focus:border-ink"
          />
          {errors.phone && <p className="mt-1 text-xs font-semibold text-red-pen">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="wtu-email" className="mb-1 block text-xs font-bold text-ink">
            {lang === "hi" ? "ईमेल (वैकल्पिक)" : "Email (optional)"}
          </label>
          <input
            id="wtu-email"
            type="email"
            {...register("email")}
            placeholder="you@example.com"
            className="h-11 w-full border border-ink/35 bg-white px-3 text-sm text-ink outline-none focus:border-ink"
          />
          {errors.email && <p className="mt-1 text-xs font-semibold text-red-pen">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="wtu-class" className="mb-1 block text-xs font-bold text-ink">
            {lang === "hi" ? "कक्षा *" : "Class *"}
          </label>
          <select
            id="wtu-class"
            {...register("className")}
            className="h-11 w-full border border-ink/35 bg-white px-3 text-sm text-ink outline-none focus:border-ink"
          >
            {["Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII", "Home Tuition"].map(
              (c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              )
            )}
          </select>
          {errors.className && <p className="mt-1 text-xs font-semibold text-red-pen">{errors.className.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="wtu-subject" className="mb-1 block text-xs font-bold text-ink">
          {lang === "hi" ? "प्रश्न का विषय *" : "Subject of Query *"}
        </label>
        <input
          id="wtu-subject"
          type="text"
          {...register("subject")}
          placeholder="e.g. Fees, batch timings, demo class, home tuition"
          className="h-11 w-full border border-ink/35 bg-white px-3 text-sm text-ink outline-none focus:border-ink"
        />
        {errors.subject && <p className="mt-1 text-xs font-semibold text-red-pen">{errors.subject.message}</p>}
      </div>

      <div>
        <label htmlFor="wtu-message" className="mb-1 block text-xs font-bold text-ink">
          {lang === "hi" ? "संदेश *" : "Message *"}
        </label>
        <textarea
          id="wtu-message"
          rows={4}
          {...register("message")}
          placeholder="Share subjects needed, school, or preferred time to call..."
          className="w-full border border-ink/35 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-ink"
        />
        {errors.message && <p className="mt-1 text-xs font-semibold text-red-pen">{errors.message.message}</p>}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink">
          <input
            type="checkbox"
            {...register("consent")}
            className="mt-0.5 h-4 w-4 accent-[#061B3A]"
          />
          <span>
            {lang === "hi"
              ? "मैं सहमत हूँ कि इस पूछताछ के उत्तर के लिए प्रकाश कुंज एजुकेशन इंस्टीट्यूट मुझसे संपर्क कर सकता है।"
              : "I agree that Prakash Kunj Education Institute may contact me to answer this query."}
          </span>
        </label>
        {errors.consent && <p className="mt-1 text-xs font-semibold text-red-pen">{errors.consent.message}</p>}
      </div>

      {serverError && (
        <p className="border-l-4 border-red-pen bg-red-pen/10 p-3 text-xs font-semibold text-red-pen">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-12 w-full items-center justify-center border-2 border-ink bg-ink px-6 text-sm font-bold text-paper shadow-[3px_3px_0_#FFB000] transition-colors hover:bg-brand-blue disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {submitting
          ? "Sending query…"
          : lang === "hi"
            ? "प्रश्न भेजें (Send Query)"
            : "Send Query"}
      </button>
    </form>
  );
}
