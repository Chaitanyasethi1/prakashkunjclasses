"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Simple rising-sun rubber-stamp logo mark (exact Master Spec colors).
 */
export function SunStampMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="2" fill="#13235A" stroke="#FFB000" strokeWidth="1.6" />
      <g stroke="#FFB000" strokeWidth="2" strokeLinecap="round">
        <line x1="24" y1="8" x2="24" y2="12.5" />
        <line x1="13" y1="12.5" x2="16" y2="15.5" />
        <line x1="35" y1="12.5" x2="32" y2="15.5" />
        <line x1="9" y1="22.5" x2="13" y2="22.5" />
        <line x1="35" y1="22.5" x2="39" y2="22.5" />
      </g>
      <path d="M14 27a10 10 0 0 1 20 0H14Z" fill="#FFB000" />
      <path
        d="M9 32c5-2.6 10-2.6 15 0 5-2.6 10-2.6 15 0v4c-5-2.4-10-2.4-15 0-5-2.4-10-2.4-15 0v-4Z"
        fill="#FBF7EC"
      />
      <path d="M11 39.5h26" stroke="#D64533" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Teacher's hand-drawn red-pen circle around an emphasised word.
 */
export function RedPenCircle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  return (
    <span className={`relative inline-block px-2 -mx-1 ${className}`}>
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 220 78"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)]"
      >
        <motion.path
          d="M18 46 C 12 16, 86 6, 152 12 C 204 17, 214 38, 198 56 C 178 74, 86 73, 30 64 C 10 60, 4 42, 26 24"
          stroke="#D64533"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={prefersReduced ? false : { pathLength: 0, opacity: 0.7 }}
          animate={{ pathLength: 1, opacity: 0.94 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </span>
  );
}

export function RedPenUnderline({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 240 16"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full"
      >
        <path
          d="M2 7 C 70 3, 175 4, 238 8"
          stroke="#D64533"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M10 13 C 82 10, 172 11, 228 13"
          stroke="#FFB000"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function RedPenTick({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 12.5 L8.8 18 L21.5 3"
        stroke="#D64533"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TapeStrip({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`masking-tape pointer-events-none block h-6 w-20 ${className}`}
    />
  );
}

export function NotebookDateBox({
  label = "Rohini Sec-1",
  pageNo = "01",
}: {
  label?: string;
  pageNo?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="inline-flex shrink-0 flex-col border border-red-pen/80 bg-paper px-2.5 py-1 text-[10px] font-mono leading-snug text-ink"
    >
      <div className="flex items-center justify-between gap-3 border-b border-red-pen/45 pb-0.5">
        <span className="uppercase tracking-wider text-red-pen">Pg.</span>
        <span className="font-bold">{pageNo}</span>
      </div>
      <div className="flex items-center justify-between gap-2 pt-0.5">
        <span className="uppercase tracking-wider text-red-pen">Loc.</span>
        <span className="whitespace-nowrap font-semibold">{label}</span>
      </div>
    </div>
  );
}

/* Original inline SVG notebook sketches for the Subject Explorer */

export function MathsSketchSvg() {
  return (
    <svg viewBox="0 0 260 170" fill="none" className="w-full max-w-[260px]" aria-hidden="true">
      {/* Axes */}
      <line x1="20" y1="138" x2="240" y2="138" stroke="#13235A" strokeWidth="1.8" />
      <line x1="36" y1="16" x2="36" y2="154" stroke="#13235A" strokeWidth="1.8" />
      {/* Right triangle */}
      <path d="M56 138 L188 138 L56 44 Z" stroke="#13235A" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="56" y="122" width="16" height="16" stroke="#D64533" strokeWidth="2" />
      {/* Arc for angle theta */}
      <path d="M164 138 A24 24 0 0 0 170 124" stroke="#FFB000" strokeWidth="2.4" />
      <text x="148" y="129" fill="#13235A" fontSize="13" fontStyle="italic" fontFamily="Georgia, serif">θ</text>
      <text x="108" y="156" fill="#13235A" fontSize="12" fontFamily="monospace">base (b)</text>
      <text x="8" y="96" fill="#13235A" fontSize="12" fontFamily="monospace" transform="rotate(-90 22 96)">h (a)</text>
      <text x="128" y="82" fill="#D64533" fontSize="13" fontWeight="bold" fontStyle="italic" fontFamily="Georgia, serif">c² = a² + b²</text>
      {/* Tick */}
      <path d="M206 42 L218 54 L242 26" stroke="#D64533" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ScienceSketchSvg() {
  return (
    <svg viewBox="0 0 260 170" fill="none" className="w-full max-w-[260px]" aria-hidden="true">
      {/* Simple electric circuit schematic */}
      <rect x="44" y="34" width="172" height="98" stroke="#13235A" strokeWidth="2.2" />
      {/* Battery */}
      <rect x="108" y="120" width="44" height="24" fill="#FBF7EC" />
      <line x1="120" y1="118" x2="120" y2="146" stroke="#13235A" strokeWidth="3.2" />
      <line x1="136" y1="124" x2="136" y2="140" stroke="#D64533" strokeWidth="2.2" />
      <text x="104" y="160" fill="#13235A" fontSize="11" fontFamily="monospace">V = I × R</text>
      {/* Resistor zigzag */}
      <rect x="88" y="24" width="84" height="20" fill="#FBF7EC" />
      <polyline
        points="88,34 98,22 110,46 122,22 134,46 146,22 158,46 168,34 172,34"
        stroke="#1F4D3A"
        strokeWidth="2.4"
        strokeLinejoin="round"
        fill="none"
      />
      <text x="115" y="16" fill="#1F4D3A" fontSize="11" fontFamily="monospace">R (Ω)</text>
      {/* Current arrow */}
      <path d="M58 64 L58 94 M52 86 L58 94 L64 86" stroke="#FFB000" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <text x="68" y="84" fill="#D64533" fontSize="12" fontStyle="italic" fontFamily="Georgia, serif">I</text>
      {/* Bulb */}
      <circle cx="216" cy="83" r="16" fill="#FBF7EC" stroke="#13235A" strokeWidth="2.2" />
      <path d="M208 83 Q216 70 224 83" stroke="#FFB000" strokeWidth="2.2" fill="none" />
    </svg>
  );
}

export function AccountsSketchSvg() {
  return (
    <svg viewBox="0 0 260 170" fill="none" className="w-full max-w-[260px]" aria-hidden="true">
      {/* Classic Indian Ledger T-Account */}
      <rect x="18" y="20" width="224" height="128" fill="#FBF7EC" stroke="#13235A" strokeWidth="2" />
      <line x1="18" y1="48" x2="242" y2="48" stroke="#13235A" strokeWidth="2" />
      <line x1="130" y1="20" x2="130" y2="148" stroke="#D64533" strokeWidth="2" />
      <line x1="18" y1="76" x2="242" y2="76" stroke="#C5D6EB" strokeWidth="1.2" />
      <line x1="18" y1="102" x2="242" y2="102" stroke="#C5D6EB" strokeWidth="1.2" />
      <line x1="18" y1="126" x2="242" y2="126" stroke="#13235A" strokeWidth="1.5" />
      <text x="28" y="39" fill="#13235A" fontSize="12" fontWeight="bold" fontFamily="monospace">Dr. Particulars</text>
      <text x="142" y="39" fill="#13235A" fontSize="12" fontWeight="bold" fontFamily="monospace">Cr. Particulars</text>
      <text x="28" y="66" fill="#455066" fontSize="11" fontFamily="monospace">To Capital A/c</text>
      <text x="142" y="66" fill="#455066" fontSize="11" fontFamily="monospace">By Cash A/c</text>
      <text x="28" y="92" fill="#455066" fontSize="11" fontFamily="monospace">To Sales A/c</text>
      <text x="142" y="92" fill="#455066" fontSize="11" fontFamily="monospace">By Bank A/c</text>
      <text x="28" y="141" fill="#D64533" fontSize="11" fontWeight="bold" fontFamily="monospace">Assets = L + C</text>
      <path d="M214 132 L222 140 L234 126" stroke="#1F4D3A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AllSubjectsSketchSvg() {
  return (
    <svg viewBox="0 0 260 170" fill="none" className="w-full max-w-[260px]" aria-hidden="true">
      {/* Stacked notebooks sketch */}
      <rect x="34" y="108" width="184" height="28" fill="#13235A" />
      <rect x="44" y="114" width="166" height="16" fill="#FBF7EC" />
      <rect x="46" y="78" width="174" height="28" fill="#D64533" />
      <rect x="56" y="84" width="156" height="16" fill="#FBF7EC" />
      <rect x="38" y="48" width="170" height="28" fill="#1F4D3A" />
      <rect x="48" y="54" width="152" height="16" fill="#FBF7EC" />
      {/* Sun rising behind stack */}
      <path d="M84 48 A44 44 0 0 1 172 48" fill="#FFB000" />
      <text x="56" y="156" fill="#13235A" fontSize="11" fontFamily="monospace">VI–VIII · NCERT All Subjects</text>
    </svg>
  );
}
