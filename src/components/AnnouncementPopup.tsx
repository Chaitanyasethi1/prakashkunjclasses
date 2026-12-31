"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { doc, getDoc } from "firebase/firestore";
import { ANNOUNCEMENT_CONFIG, type AnnouncementConfig } from "@/config/addon";
import { getFirebaseDb, isFirebaseConfigured } from "@/lib/firebase/client";
import { useLanguage } from "./LanguageProvider";

const POPUP_SESSION_KEY = "pk-announcement-seen-";
const PORTAL_PREFIXES = ["/login", "/signup", "/offline-portal", "/admin", "/teacher", "/student"];

export function AnnouncementPopup() {
  const { lang } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [liveCfg, setLiveCfg] = useState<AnnouncementConfig>(ANNOUNCEMENT_CONFIG);

  useEffect(() => {
    if (!isFirebaseConfigured()) return;
    let active = true;
    getDoc(doc(getFirebaseDb(), "settings", "announcement"))
      .then((snap) => {
        if (!active || !snap.exists()) return;
        setLiveCfg((prev) => ({ ...prev, ...(snap.data() as Partial<AnnouncementConfig>) }));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const cfg = liveCfg;

  useEffect(() => {
    if (!cfg.enabled) return;
    if (PORTAL_PREFIXES.some((p) => pathname.startsWith(p))) return;

    const today = new Date().toISOString().slice(0, 10);
    if (cfg.expiryDateISO && today > cfg.expiryDateISO) return;

    const storageKey = `${POPUP_SESSION_KEY}${cfg.id}`;
    try {
      if (window.sessionStorage.getItem(storageKey) === "1") return;
    } catch {
      return;
    }

    const timer = window.setTimeout(() => {
      // Never interrupt a user filling out a form (including Book Your Test)!
      if ((window as Window & { __pkFillingTestForm?: boolean }).__pkFillingTestForm) {
        return;
      }
      const activeTag = document.activeElement?.tagName;
      if (activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT") {
        return;
      }
      setOpen(true);
    }, 8000);

    return () => window.clearTimeout(timer);
  }, [cfg.enabled, cfg.expiryDateISO, cfg.id, pathname]);

  const dismiss = () => {
    setOpen(false);
    try {
      window.sessionStorage.setItem(`${POPUP_SESSION_KEY}${cfg.id}`, "1");
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pk-announcement-title"
      onClick={dismiss}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/55 p-4 no-print"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7"
      >

        <button
          type="button"
          onClick={dismiss}
          aria-label="Close announcement"
          className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center border border-ink/30 bg-paper text-ink hover:bg-sticky"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-red-pen">
          {lang === "hi" ? cfg.batchHi : cfg.batchEn}
        </p>
        <h2
          id="pk-announcement-title"
          className="mt-1.5 font-display text-2xl font-bold text-ink"
        >
          {lang === "hi" ? cfg.titleHi : cfg.titleEn}
        </h2>

        {(cfg.startDateEn || cfg.startDateHi) && (
          <p className="mt-1.5 text-sm font-semibold text-chalkboard">
            {lang === "hi" ? cfg.startDateHi : cfg.startDateEn}
          </p>
        )}

        {(lang === "hi" ? cfg.highlightsHi : cfg.highlightsEn).length > 0 && (
          <ul className="mt-4 space-y-1.5 border-y border-rule py-3 text-sm text-ink">
            {(lang === "hi" ? cfg.highlightsHi : cfg.highlightsEn).map((h) => (
              <li key={h}>• {h}</li>
            ))}
          </ul>
        )}

        {cfg.feeNoteEn && (
          <p className="mt-3 text-xs font-medium text-graphite">
            {lang === "hi" ? cfg.feeNoteHi : cfg.feeNoteEn}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href={cfg.ctaHref}
            onClick={dismiss}
            className="inline-flex h-10 items-center border-2 border-ink bg-marigold px-5 text-sm font-bold text-ink shadow-[2px_2px_0_#061B3A]"
          >
            {lang === "hi" ? cfg.ctaLabelHi : cfg.ctaLabelEn}
          </Link>
          <button
            type="button"
            onClick={dismiss}
            className="border-b border-ink/40 py-1 text-xs font-semibold text-graphite hover:text-ink"
          >
            {lang === "hi" ? "अभी नहीं" : "Maybe later"}
          </button>
        </div>
      </div>
    </div>
  );
}
