"use client";

import React from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

export function LogoMark({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#0F1B3D" />
      <g stroke="#FFB703" strokeWidth="2.8" strokeLinecap="round">
        <line x1="32" y1="9" x2="32" y2="15" />
        <line x1="17" y1="15" x2="21.5" y2="19.5" />
        <line x1="47" y1="15" x2="42.5" y2="19.5" />
        <line x1="10.5" y1="30" x2="16.5" y2="30" />
        <line x1="47.5" y1="30" x2="53.5" y2="30" />
        <line x1="14" y1="21.5" x2="18.8" y2="23.8" />
        <line x1="50" y1="21.5" x2="45.2" y2="23.8" />
      </g>
      <path d="M18 35.5a14 14 0 0 1 28 0H18Z" fill="#FFB703" />
      <path
        d="M11 41.5c7.5-3.4 14.5-3.4 21 0 6.5-3.4 13.5-3.4 21 0V46c-7.5-3.2-14.5-3.2-21 0-6.5-3.2-13.5-3.2-21 0v-4.5Z"
        fill="#FFFBF2"
      />
      <path
        d="M14.5 49c6.2-2.4 12-2.4 17.5 0 5.5-2.4 11.3-2.4 17.5 0"
        stroke="#B8963E"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Small rising sun gliding along the top viewport bar to mark scroll progress.
 */
export function ScrollSunProgress() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const left = useTransform(smooth, [0, 1], ["0%", "100%"]);
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-navy/10 pointer-events-none no-print"
    >
      <motion.div
        style={{ scaleX: smooth, transformOrigin: "0% 50%" }}
        className="h-full w-full bg-gradient-to-r from-gold via-sun to-sun-light"
      />
      <motion.div
        style={{ left }}
        className="absolute -top-[5px] -translate-x-1/2 flex items-center justify-center"
      >
        <span className="relative flex h-3.5 w-3.5 items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-sun/45 blur-[2px]" />
          <span className="relative h-2.5 w-2.5 rounded-full bg-sun ring-2 ring-navy" />
        </span>
      </motion.div>
    </div>
  );
}

/**
 * Signature rising-sun rays section divider.
 */
export function SunRayDivider({
  from = "cream",
  to = "sky",
  flip = false,
}: {
  from?: "cream" | "sky" | "sky-soft" | "navy" | "white";
  to?: "cream" | "sky" | "sky-soft" | "navy" | "white";
  flip?: boolean;
}) {
  const fillMap = {
    cream: "#FFFBF2",
    sky: "#DCEEFB",
    "sky-soft": "#EDF6FD",
    navy: "#0F1B3D",
    white: "#FFFFFF",
  };
  const bg = fillMap[from];
  const fg = fillMap[to];
  const rayStroke = to === "navy" || from === "navy" ? "#FFB703" : "#B8963E";
  const rayOpacity = to === "navy" || from === "navy" ? 0.35 : 0.25;

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden leading-none select-none"
      style={{ backgroundColor: bg }}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`block h-10 w-full sm:h-14 md:h-[72px] ${flip ? "scale-x-[-1]" : ""}`}
      >
        {/* Subtle emanating sun rays from center horizon */}
        <g stroke={rayStroke} strokeOpacity={rayOpacity} strokeWidth="1.25">
          <line x1="720" y1="68" x2="260" y2="2" />
          <line x1="720" y1="68" x2="430" y2="0" />
          <line x1="720" y1="68" x2="575" y2="0" />
          <line x1="720" y1="68" x2="720" y2="0" />
          <line x1="720" y1="68" x2="865" y2="0" />
          <line x1="720" y1="68" x2="1010" y2="0" />
          <line x1="720" y1="68" x2="1180" y2="2" />
        </g>
        {/* Gentle sunrise horizon hill */}
        <path
          d="M0,48 C280,14 520,8 720,8 C920,8 1160,14 1440,48 L1440,72 L0,72 Z"
          fill={fg}
        />
        {/* Rising sun half-disc peeking at crest */}
        <path
          d="M688,18 A32,32 0 0 1 752,18"
          fill="none"
          stroke={rayStroke}
          strokeOpacity={rayOpacity + 0.2}
          strokeWidth="1.5"
        />
        <circle cx="720" cy="11" r="4.5" fill="#FFB703" />
      </svg>
    </div>
  );
}

/**
 * Animated hand-drawn underline accent beneath key display words.
 */
export function HandUnderline({
  children,
  color = "#FFB703",
  className = "",
}: {
  children: React.ReactNode;
  color?: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 260 18"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute -bottom-1.5 left-0 w-full h-3 sm:h-4 pointer-events-none"
      >
        <motion.path
          d="M3 13 C 62 3, 188 2, 257 10"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          initial={prefersReduced ? false : { pathLength: 0, opacity: 0.4 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        />
      </svg>
    </span>
  );
}

/**
 * Animated rising sun that rises behind the hero artwork on page load.
 */
export function HeroRisingSun() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] lg:w-[540px] lg:h-[540px]"
    >
      <motion.svg
        viewBox="0 0 500 500"
        fill="none"
        className="w-full h-full"
        initial={prefersReduced ? false : { y: 42, scale: 0.9, opacity: 0.25 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <defs>
          <radialGradient id="heroSunCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD166" stopOpacity="0.95" />
            <stop offset="58%" stopColor="#FFB703" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#FFB703" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Outer rotating fine rays */}
        <motion.g
          stroke="#B8963E"
          strokeOpacity="0.32"
          strokeWidth="1.5"
          strokeDasharray="6 8"
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          style={{ originX: "250px", originY: "250px" }}
        >
          {Array.from({ length: 18 }).map((_, idx) => {
            const angle = (idx * 20 * Math.PI) / 180;
            const x1 = Number((250 + Math.cos(angle) * 145).toFixed(2));
            const y1 = Number((250 + Math.sin(angle) * 145).toFixed(2));
            const x2 = Number((250 + Math.cos(angle) * 238).toFixed(2));
            const y2 = Number((250 + Math.sin(angle) * 238).toFixed(2));
            return <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} strokeLinecap="round" />;
          })}
        </motion.g>
        {/* Concentric warm glow rings */}
        <circle cx="250" cy="250" r="205" fill="url(#heroSunCore)" opacity="0.28" />
        <circle cx="250" cy="250" r="142" fill="#FFB703" fillOpacity="0.18" />
        <circle
          cx="250"
          cy="250"
          r="128"
          stroke="#FFB703"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
      </motion.svg>
    </div>
  );
}

/**
 * Original chalk-style maths & science doodles for subtle editorial atmosphere.
 */
export function ChalkDoodles({
  tone = "dark",
  className = "",
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const stroke = tone === "dark" ? "#0F1B3D" : "#FFFBF2";
  const accent = "#FFB703";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      {/* Top-left right triangle doodle */}
      <svg
        viewBox="0 0 120 90"
        className="absolute top-10 left-4 w-24 opacity-[0.09] sm:w-32 sm:left-10"
        fill="none"
      >
        <path d="M16 74 L98 74 L16 18 Z" stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M16 62 L28 62 L28 74" stroke={accent} strokeWidth="1.8" />
        <text x="52" y="86" fill={stroke} fontSize="10" fontFamily="monospace">a² + b² = c²</text>
        <text x="4" y="48" fill={stroke} fontSize="9" fontFamily="monospace">h</text>
      </svg>

      {/* Top-right sine wave doodle */}
      <svg
        viewBox="0 0 150 60"
        className="absolute top-12 right-6 w-28 opacity-[0.09] sm:w-40 sm:right-12"
        fill="none"
      >
        <line x1="8" y1="30" x2="142" y2="30" stroke={stroke} strokeWidth="1" strokeDasharray="3 4" />
        <path
          d="M10 30 Q 32 4, 54 30 T 98 30 T 142 30"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="17" r="3" fill={accent} />
        <circle cx="76" cy="43" r="3" fill={accent} />
      </svg>

      {/* Bottom-left atom orbit doodle */}
      <svg
        viewBox="0 0 90 90"
        className="hidden md:block absolute bottom-12 left-12 w-20 opacity-[0.08]"
        fill="none"
      >
        <circle cx="45" cy="45" r="4" fill={accent} />
        <ellipse cx="45" cy="45" rx="34" ry="13" stroke={stroke} strokeWidth="1.4" />
        <ellipse
          cx="45"
          cy="45"
          rx="34"
          ry="13"
          transform="rotate(60 45 45)"
          stroke={stroke}
          strokeWidth="1.4"
        />
        <ellipse
          cx="45"
          cy="45"
          rx="34"
          ry="13"
          transform="rotate(-60 45 45)"
          stroke={stroke}
          strokeWidth="1.4"
        />
      </svg>

      {/* Bottom-right parabola / coordinate axes */}
      <svg
        viewBox="0 0 110 90"
        className="hidden md:block absolute bottom-10 right-12 w-24 opacity-[0.08]"
        fill="none"
      >
        <line x1="12" y1="74" x2="100" y2="74" stroke={stroke} strokeWidth="1.4" />
        <line x1="56" y1="10" x2="56" y2="82" stroke={stroke} strokeWidth="1.4" />
        <path d="M22 18 Q 56 84 90 18" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
