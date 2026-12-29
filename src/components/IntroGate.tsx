"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/config/site";

const NotebookIntro3D = dynamic(() => import("./NotebookIntro3D"), {
  ssr: false,
});

const INTRO_SEEN_KEY = "pk-notebook-intro-seen";

function detectShouldUseStillFallback(): boolean {
  if (typeof window === "undefined") return true;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return true;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  if (nav.connection?.saveData) return true;
  if (nav.connection?.effectiveType && /2g/.test(nav.connection.effectiveType)) return true;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) return true;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2) return true;

  try {
    const testCanvas = document.createElement("canvas");
    const gl = testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
    if (!gl) return true;
  } catch {
    return true;
  }
  return false;
}

/**
 * Once-per-visit, max-3-second 3D opening overlay.
 * Never blocks SSR or first paint of the Hero headline & Call button.
 */
export function IntroGate({
  forceShow,
  onDone,
}: {
  forceShow: boolean;
  onDone: () => void;
}) {
  const [visible, setVisible] = useState(false);
  const [useStill, setUseStill] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const dismissedRef = useRef(false);

  const handleProgress = (p: number) => {
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.min(Math.max(p, 0), 1)})`;
    }
  };

  const dismiss = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setVisible(false);
    onDone();
  };

  // Start the exact 3s cap only once WebGL renders its first real frame,
  // so lazy-load + shader compile never cuts the opening animation in half!
  const handleSceneReady = () => {
    if (dismissedRef.current) return;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(dismiss, 3000);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced && !forceShow) {
      return;
    }

    const alreadySeen =
      !forceShow &&
      (() => {
        try {
          return window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
        } catch {
          return false;
        }
      })();

    if (alreadySeen) return;

    dismissedRef.current = false;
    const fallback = detectShouldUseStillFallback();
    const rafId = window.requestAnimationFrame(() => {
      setUseStill(fallback);
      setVisible(true);
    });

    // Fallback safety timer in case 3D chunk or WebGL stalls
    timerRef.current = window.setTimeout(dismiss, fallback ? 1800 : 4200);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forceShow]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label={`${SITE_CONFIG.name} opening animation`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] flex flex-col bg-[#F5DEC4]"
        >
          {/* Background still image shown immediately while 3D lazy-loads (or on slow phones) */}
          <div className="absolute inset-0">
            <Image
              src="/images/dawn-notebook-still.jpg"
              alt="Open school notebook on a stack of textbooks at dawn"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* 3D R3F canvas layered seamlessly once loaded */}
          {!useStill && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.32, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <NotebookIntro3D
                onComplete={dismiss}
                onProgress={handleProgress}
                onReady={handleSceneReady}
              />
            </motion.div>
          )}

          {/* Minimal unobtrusive brand stamp & Skip button */}
          <div className="pointer-events-none relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5 border-2 border-ink bg-white/95 px-3 py-1.5 paper-shadow">
                <div className="relative h-9 w-9 shrink-0 overflow-hidden">
                  <Image
                    src="/images/prakash-kunj-logo.jpg"
                    alt="Prakash Kunj Classes logo"
                    fill
                    sizes="36px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="font-display text-sm font-bold leading-tight text-ink sm:text-base">
                    {SITE_CONFIG.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-brand-blue">
                    Avantika · Rohini Sec-1
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={dismiss}
                className="pointer-events-auto border-2 border-ink-deep bg-paper px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink-deep shadow-[2px_2px_0_#0E203D] transition-transform hover:-translate-y-0.5 hover:bg-sticky"
              >
                Skip →
              </button>
            </div>

            <div className="flex items-end justify-end">
              <a
                href={SITE_CONFIG.phonePrimaryHref}
                className="pointer-events-auto border border-marigold/60 bg-ink-deep px-3.5 py-1.5 font-mono text-xs font-semibold text-paper shadow-sm"
              >
                {SITE_CONFIG.phonePrimary}
              </a>
            </div>
          </div>

          {/* Thin marigold ink progress line along the very bottom */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-10 h-[3px] w-full bg-ink-deep/12"
          >
            <div
              ref={progressBarRef}
              style={{ transform: "scaleX(0)", transformOrigin: "0% 50%" }}
              className="h-full w-full bg-marigold transition-transform duration-75 ease-linear"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
