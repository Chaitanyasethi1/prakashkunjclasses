"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { doc, getDoc } from "firebase/firestore";
import { BANNER_SLIDES, type BannerSlide } from "@/config/addon";
import { getFirebaseDb, isFirebaseConfigured } from "@/lib/firebase/client";
import { useLanguage } from "./LanguageProvider";

function isSlideActiveToday(slide: BannerSlide, todayISO: string): boolean {
  if (!slide.visible) return false;
  if (slide.startDateISO && todayISO < slide.startDateISO) return false;
  if (slide.endDateISO && todayISO > slide.endDateISO) return false;
  return true;
}

export function BannerCarousel({
  slidesOverride,
}: {
  slidesOverride?: BannerSlide[];
}) {
  const { lang } = useLanguage();
  const [liveSlides, setLiveSlides] = useState<BannerSlide[] | null>(null);

  useEffect(() => {
    if (slidesOverride || !isFirebaseConfigured()) return;
    let active = true;
    getDoc(doc(getFirebaseDb(), "settings", "banners"))
      .then((snap) => {
        if (!active || !snap.exists()) return;
        const data = snap.data();
        if (Array.isArray(data.slides) && data.slides.length > 0) {
          setLiveSlides(data.slides as BannerSlide[]);
        }
      })
      .catch(() => {
        // Fallback silently to default config
      });
    return () => {
      active = false;
    };
  }, [slidesOverride]);

  const slides = useMemo(() => {
    const source = slidesOverride ?? liveSlides ?? BANNER_SLIDES;
    const today = new Date().toISOString().slice(0, 10);
    return source
      .filter((s) => isSlideActiveToday(s, today))
      .sort((a, b) => a.order - b.order)
      .slice(0, 5);
  }, [slidesOverride, liveSlides]);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = slides.length;
  const safeIndex = count > 0 ? index % count : 0;

  useEffect(() => {
    if (paused || count <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused, count]);

  if (count === 0) return null;

  const current = slides[safeIndex];
  const goPrev = () => setIndex((i) => (i - 1 + count) % count);
  const goNext = () => setIndex((i) => (i + 1) % count);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") goPrev();
    if (e.key === "ArrowRight") goNext();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
      const diff = endX - touchStartX.current;
      if (Math.abs(diff) > 45) {
        if (diff > 0) goPrev();
        else goNext();
      }
    }
    touchStartX.current = null;
    setPaused(false);
  };

  const themeBg = {
    navy: "bg-[#061B3A] text-paper",
    chalkboard: "bg-[#1F4D3A] text-chalk",
    cobalt: "bg-[#0052A3] text-paper",
    paper: "bg-paper text-ink",
  }[current.theme];

  const isLight = current.theme === "paper";

  return (
    <section
      aria-roledescription="carousel"
      aria-label={lang === "hi" ? "मुख्य बैनर" : "Featured programmes banner"}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`relative w-full overflow-hidden border-b-2 border-ink focus:outline-none ${themeBg}`}
    >
      {/* ---------------- DESKTOP LAYOUT (1920 x 350 wide ratio, real HTML text on left, artwork on right) ---------------- */}
      <div className="relative hidden w-full md:block">
        <div className="relative mx-auto flex min-h-[290px] w-full max-w-[1920px] items-center lg:aspect-[1920/350] lg:max-h-[410px]">
          {/* Right-side artwork (clean matte fade into left solid color — zero purple/neon gradients) */}
          <div className="absolute inset-y-0 right-0 w-[52%] lg:w-[46%]">
            <Image
              key={`desk-${current.id}`}
              src={current.desktopImage}
              alt={current.alt}
              fill
              priority={safeIndex === 0}
              sizes="50vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-28"
              style={{
                background: isLight
                  ? "linear-gradient(to right, #FBF7EC, rgba(251,247,236,0))"
                  : current.theme === "chalkboard"
                    ? "linear-gradient(to right, #1F4D3A, rgba(31,77,58,0))"
                    : current.theme === "cobalt"
                      ? "linear-gradient(to right, #0052A3, rgba(0,82,163,0))"
                      : "linear-gradient(to right, #061B3A, rgba(6,27,58,0))",
              }}
            />
          </div>

          {/* Left HTML text */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-14 py-8 md:px-16 lg:px-16">
            <div className="max-w-[54%] lg:max-w-[56%]">
              <p
                className={`font-mono text-[11px] font-bold uppercase tracking-[0.16em] ${
                  isLight ? "text-red-pen" : "text-marigold"
                }`}
              >
                {lang === "hi" ? current.eyebrowHi : current.eyebrowEn}
              </p>
              <h2
                className={`mt-2 font-display text-3xl font-bold leading-[1.1] tracking-tight lg:text-[42px] ${
                  isLight ? "text-ink" : "text-paper"
                }`}
              >
                {lang === "hi" ? current.titleHi : current.titleEn}
              </h2>
              <p
                className={`mt-2.5 max-w-xl text-sm leading-relaxed lg:text-[15.5px] ${
                  isLight ? "text-graphite" : "text-paper/85"
                }`}
              >
                {lang === "hi" ? current.subtitleHi : current.subtitleEn}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href={current.ctaHref}
                  className={`inline-flex h-10.5 items-center border-2 px-5 text-sm font-bold transition-transform hover:-translate-y-0.5 ${
                    isLight
                      ? "border-ink bg-ink text-paper shadow-[3px_3px_0_#0078D7]"
                      : "border-marigold bg-marigold text-ink shadow-[3px_3px_0_#041229]"
                  }`}
                >
                  {lang === "hi" ? current.ctaLabelHi : current.ctaLabelEn}
                </Link>
                <a
                  href="tel:+917011262841"
                  className={`inline-flex h-10.5 items-center border px-4 font-mono text-xs font-semibold ${
                    isLight
                      ? "border-ink/40 bg-paper text-ink hover:border-ink"
                      : "border-paper/35 text-paper hover:border-paper"
                  }`}
                >
                  Call +91 7011262841
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- MOBILE LAYOUT (Dedicated mobile artwork above crisp reading panel — zero text over faces) ---------------- */}
      <div className="relative block md:hidden">
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <Image
            key={`mob-${current.id}`}
            src={current.mobileImage}
            alt={current.alt}
            fill
            priority={safeIndex === 0}
            sizes="100vw"
            className="object-cover object-[50%_28%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-14"
            style={{
              background: isLight
                ? "linear-gradient(to top, #FBF7EC, rgba(251,247,236,0))"
                : current.theme === "chalkboard"
                  ? "linear-gradient(to top, #1F4D3A, rgba(31,77,58,0))"
                  : current.theme === "cobalt"
                    ? "linear-gradient(to top, #0052A3, rgba(0,82,163,0))"
                    : "linear-gradient(to top, #061B3A, rgba(6,27,58,0))",
            }}
          />
        </div>

        <div className="relative z-10 px-4 pb-11 pt-2">
          <p
            className={`font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] ${
              isLight ? "text-red-pen" : "text-marigold"
            }`}
          >
            {lang === "hi" ? current.eyebrowHi : current.eyebrowEn}
          </p>
          <h2
            className={`mt-1.5 font-display text-[26px] font-bold leading-[1.12] ${
              isLight ? "text-ink" : "text-paper"
            }`}
          >
            {lang === "hi" ? current.titleHi : current.titleEn}
          </h2>
          <p
            className={`mt-2 text-sm leading-relaxed ${
              isLight ? "text-graphite" : "text-paper/85"
            }`}
          >
            {lang === "hi" ? current.subtitleHi : current.subtitleEn}
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Link
              href={current.ctaHref}
              className={`inline-flex h-10 items-center border-2 px-4 text-xs font-bold ${
                isLight
                  ? "border-ink bg-ink text-paper"
                  : "border-marigold bg-marigold text-ink"
              }`}
            >
              {lang === "hi" ? current.ctaLabelHi : current.ctaLabelEn}
            </Link>
            <a
              href="tel:+917011262841"
              className={`inline-flex h-10 items-center border px-3 font-mono text-[11px] font-semibold ${
                isLight
                  ? "border-ink/40 bg-paper text-ink"
                  : "border-paper/45 bg-ink/35 text-paper"
              }`}
            >
              +91 7011262841
            </a>
          </div>
        </div>
      </div>

      {/* Carousel Arrows (desktop) */}
      {count > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center border border-ink/40 bg-paper/95 text-ink transition-colors hover:bg-marigold md:flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center border border-ink/40 bg-paper/95 text-ink transition-colors hover:bg-marigold md:flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Dots */}
          <div
            className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2"
            role="tablist"
            aria-label="Slide selector"
          >
            {slides.map((s, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Slide ${idx + 1}: ${s.titleEn}`}
                  onClick={() => setIndex(idx)}
                  className={`h-2 transition-all ${
                    active
                      ? isLight
                        ? "w-6 bg-ink"
                        : "w-6 bg-marigold"
                      : isLight
                        ? "w-2 bg-ink/30 hover:bg-ink/60"
                        : "w-2 bg-paper/45 hover:bg-paper/80"
                  }`}
                />
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
