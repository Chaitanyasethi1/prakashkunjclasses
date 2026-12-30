"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import {
  registrationFullSchema,
  registrationStep1Schema,
  registrationStep2Schema,
  type RegistrationInput,
} from "@/lib/validation/forms";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

const SUBJECT_CHOICES = [
  "All Subjects (VI–VIII)",
  "Mathematics",
  "Science",
  "Physics",
  "Chemistry",
  "Biology",
  "Accountancy",
];

export function RegistrationForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [done, setDone] = useState<{
    refCode: string;
    saved: boolean;
    emailStatus: string;
    studentName: string;
    className: string;
    mode: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    control,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<RegistrationInput>({
    resolver: zodResolver(registrationFullSchema),
    defaultValues: {
      studentName: "",
      dob: "",
      className: "Class X",
      subjects: ["Mathematics"],
      school: "",
      mode: "offline",
      parentName: "",
      parentPhone: "",
      parentEmail: "",
      address: "",
      parentalConsent: false,
      website: "",
    },
  });

  const watchedSubjects = useWatch({ control, name: "subjects" });
  const selectedSubjects = watchedSubjects ?? [];
  const allValues = useWatch({ control });

  const toggleSubject = (sub: string) => {
    const next = selectedSubjects.includes(sub)
      ? selectedSubjects.filter((s) => s !== sub)
      : [...selectedSubjects, sub];
    setValue("subjects", next, { shouldValidate: true });
  };

  const nextFromStep1 = () => {
    clearErrors();
    const res = registrationStep1Schema.safeParse(getValues());
    if (!res.success) {
      res.error.issues.forEach((i) => {
        setError(i.path[0] as keyof RegistrationInput, { message: i.message });
      });
      return;
    }
    setStep(2);
  };

  const nextFromStep2 = () => {
    clearErrors();
    const res = registrationStep2Schema.safeParse(getValues());
    if (!res.success) {
      res.error.issues.forEach((i) => {
        setError(i.path[0] as keyof RegistrationInput, { message: i.message });
      });
      return;
    }
    setStep(3);
  };

  const onSubmit = async (values: RegistrationInput) => {
    if (submitting) return;
    setSubmitting(true);
    setServerError("");
    try {
      const res = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok || !data.ok || !data.refCode) {
        if (data.fieldErrors) {
          Object.entries(data.fieldErrors).forEach(([k, msg]) => {
            setError(k as keyof RegistrationInput, { message: String(msg) });
          });
        }
        setServerError(data.error ?? "Submission failed. Your details are preserved — please retry.");
        return;
      }
      setDone({
        refCode: data.refCode,
        saved: Boolean(data.saved),
        emailStatus: data.emailStatus ?? "not_configured",
        studentName: values.studentName,
        className: values.className,
        mode: values.mode,
      });
    } catch {
      setServerError("Network error — please keep this page open and retry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    const waUrl = buildWhatsAppUrl(
      `Hello ${SITE_CONFIG.contactPerson}, I submitted a registration (${done.refCode}) for ${done.studentName} (${done.className}, ${done.mode}).`
    );
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-chalkboard" />
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-chalkboard">
              Pending Approval
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink">
              Reference: {done.refCode}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-graphite">
              Registration for <strong className="text-ink">{done.studentName}</strong> (
              {done.className}, {done.mode}) is marked <strong>Pending approval</strong>.{" "}
              {done.saved
                ? "It has been saved to our database for review by Pankaj Kumar."
                : "Firestore rules are not enabled yet on the project, so please also tap WhatsApp below to share this reference number directly."}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 border-2 border-ink bg-marigold px-5 text-sm font-bold text-ink shadow-[2px_2px_0_#061B3A]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Share on WhatsApp</span>
              </a>
              <Link
                href="/"
                className="inline-flex h-11 items-center border-2 border-ink bg-paper px-5 text-sm font-semibold text-ink"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      {/* Hidden honeypot */}
      <div className="hidden" aria-hidden="true">
        <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {/* Stepper */}
      <div className="mb-6 grid grid-cols-3 gap-2 border-b border-rule pb-4 font-mono text-[11px] font-bold uppercase tracking-wider">
        {[
          { n: 1, label: "1. Student" },
          { n: 2, label: "2. Parent" },
          { n: 3, label: "3. Consent" },
        ].map((s) => (
          <div
            key={s.n}
            className={`border-b-2 pb-1.5 ${
              step === s.n
                ? "border-red-pen text-ink"
                : step > s.n
                  ? "border-marigold text-chalkboard"
                  : "border-transparent text-graphite/60"
            }`}
          >
            {s.label}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-name" className="mb-1 block text-xs font-bold text-ink">
                Student Full Name *
              </label>
              <input
                id="reg-name"
                type="text"
                {...register("studentName")}
                className="h-11 w-full border border-ink/35 bg-white px-3 text-sm outline-none focus:border-ink"
              />
              {errors.studentName && <p className="mt-1 text-xs font-semibold text-red-pen">{errors.studentName.message}</p>}
            </div>
            <div>
              <label htmlFor="reg-dob" className="mb-1 block text-xs font-bold text-ink">
                Date of Birth *
              </label>
              <input
                id="reg-dob"
                type="date"
                {...register("dob")}
                className="h-11 w-full border border-ink/35 bg-white px-3 text-sm outline-none focus:border-ink"
              />
              {errors.dob && <p className="mt-1 text-xs font-semibold text-red-pen">{errors.dob.message}</p>}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-class" className="mb-1 block text-xs font-bold text-ink">
                Class *
              </label>
              <select
                id="reg-class"
                {...register("className")}
                className="h-11 w-full border border-ink/35 bg-white px-3 text-sm outline-none focus:border-ink"
              >
                {["Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"].map(
                  (c) => (
                    <option key={c} value={c}>{c}</option>
                  )
                )}
              </select>
            </div>
            <div>
              <label htmlFor="reg-school" className="mb-1 block text-xs font-bold text-ink">
                School Name *
              </label>
              <input
                id="reg-school"
                type="text"
                {...register("school")}
                className="h-11 w-full border border-ink/35 bg-white px-3 text-sm outline-none focus:border-ink"
              />
              {errors.school && <p className="mt-1 text-xs font-semibold text-red-pen">{errors.school.message}</p>}
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-xs font-bold text-ink">Subjects *</p>
            <div className="flex flex-wrap gap-2">
              {SUBJECT_CHOICES.map((sub) => {
                const active = selectedSubjects.includes(sub);
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => toggleSubject(sub)}
                    className={`border px-3 py-1.5 text-xs font-semibold ${
                      active
                        ? "border-ink bg-ink text-paper"
                        : "border-ink/30 bg-white text-ink hover:border-ink"
                    }`}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>
            {errors.subjects && <p className="mt-1 text-xs font-semibold text-red-pen">{errors.subjects.message}</p>}
          </div>

          <div>
            <p className="mb-1.5 text-xs font-bold text-ink">Study Mode *</p>
            <div className="flex gap-3">
              {(["offline", "online"] as const).map((m) => (
                <label
                  key={m}
                  className="flex cursor-pointer items-center gap-2 border border-ink/30 bg-white px-4 py-2 text-sm font-semibold capitalize"
                >
                  <input type="radio" value={m} {...register("mode")} className="accent-[#061B3A]" />
                  {m}
                </label>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={nextFromStep1}
              className="inline-flex h-11 items-center gap-2 border-2 border-ink bg-ink px-6 text-sm font-bold text-paper shadow-[3px_3px_0_#FFB000]"
            >
              Next: Parent Details <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-pname" className="mb-1 block text-xs font-bold text-ink">
                Parent / Guardian Name *
              </label>
              <input
                id="reg-pname"
                type="text"
                {...register("parentName")}
                className="h-11 w-full border border-ink/35 bg-white px-3 text-sm outline-none focus:border-ink"
              />
              {errors.parentName && <p className="mt-1 text-xs font-semibold text-red-pen">{errors.parentName.message}</p>}
            </div>
            <div>
              <label htmlFor="reg-pphone" className="mb-1 block text-xs font-bold text-ink">
                Parent Mobile (10-digit India) *
              </label>
              <input
                id="reg-pphone"
                type="tel"
                inputMode="numeric"
                {...register("parentPhone")}
                placeholder="98XXXXXXXX"
                className="h-11 w-full border border-ink/35 bg-white px-3 text-sm outline-none focus:border-ink"
              />
              {errors.parentPhone && <p className="mt-1 text-xs font-semibold text-red-pen">{errors.parentPhone.message}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="reg-pemail" className="mb-1 block text-xs font-bold text-ink">
              Parent Email (optional — for confirmation email)
            </label>
            <input
              id="reg-pemail"
              type="email"
              {...register("parentEmail")}
              className="h-11 w-full border border-ink/35 bg-white px-3 text-sm outline-none focus:border-ink"
            />
            {errors.parentEmail && <p className="mt-1 text-xs font-semibold text-red-pen">{errors.parentEmail.message}</p>}
          </div>

          <div>
            <label htmlFor="reg-addr" className="mb-1 block text-xs font-bold text-ink">
              Address / Locality *
            </label>
            <textarea
              id="reg-addr"
              rows={2}
              {...register("address")}
              placeholder="House/Sector, Rohini, Delhi"
              className="w-full border border-ink/35 bg-white px-3 py-2 text-sm outline-none focus:border-ink"
            />
            {errors.address && <p className="mt-1 text-xs font-semibold text-red-pen">{errors.address.message}</p>}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex h-11 items-center gap-1.5 border-2 border-ink bg-paper px-4 text-sm font-semibold text-ink"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
            <button
              type="button"
              onClick={nextFromStep2}
              className="inline-flex h-11 items-center gap-2 border-2 border-ink bg-ink px-6 text-sm font-bold text-paper shadow-[3px_3px_0_#FFB000]"
            >
              Next: Review &amp; Consent <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div className="border border-ink/25 bg-paper-warm p-4 text-sm space-y-1.5">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-red-pen">
              Review Application
            </p>
            <p><strong>Student:</strong> {allValues.studentName} ({allValues.dob})</p>
            <p><strong>Class &amp; School:</strong> {allValues.className} · {allValues.school}</p>
            <p><strong>Subjects:</strong> {(allValues.subjects ?? []).join(", ")} · <span className="capitalize">{allValues.mode}</span></p>
            <p><strong>Parent:</strong> {allValues.parentName} · +91 {allValues.parentPhone}</p>
            {allValues.parentEmail && <p><strong>Email:</strong> {allValues.parentEmail}</p>}
            <p><strong>Address:</strong> {allValues.address}</p>
          </div>

          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink">
            <input
              type="checkbox"
              {...register("parentalConsent")}
              className="mt-0.5 h-4 w-4 accent-[#061B3A]"
            />
            <span>
              I am the parent / legal guardian and give consent for {SITE_CONFIG.name} to store
              these details strictly for admission review and communication (no ads or third-party
              tracking).
            </span>
          </label>
          {errors.parentalConsent && (
            <p className="text-xs font-semibold text-red-pen">{errors.parentalConsent.message}</p>
          )}

          {serverError && (
            <p className="border-l-4 border-red-pen bg-red-pen/10 p-3 text-xs font-semibold text-red-pen">
              {serverError}
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex h-11 items-center gap-1.5 border-2 border-ink bg-paper px-4 text-sm font-semibold text-ink"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex h-11 items-center gap-2 border-2 border-ink bg-marigold px-6 text-sm font-bold text-ink shadow-[3px_3px_0_#061B3A] disabled:opacity-60"
            >
              {submitting ? "Submitting…" : "Submit Registration"}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
