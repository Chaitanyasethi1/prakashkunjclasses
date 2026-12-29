"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MessageCircle, Phone, Send, X } from "lucide-react";
import { CHATBOT_CONFIG, type ChatbotTopic } from "@/config/addon";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

function PrakashSahayakMascot({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Friendly notebook-bot head */}
      <line x1="32" y1="7" x2="32" y2="15" stroke="#061B3A" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="6" r="4" fill="#FFB000" stroke="#061B3A" strokeWidth="2" />
      <rect x="12" y="16" width="40" height="32" rx="10" fill="#061B3A" />
      <rect x="17" y="22" width="30" height="19" rx="5" fill="#FBF7EC" />
      {/* Friendly smiling eyes */}
      <circle cx="25.5" cy="30" r="2.8" fill="#0078D7" />
      <circle cx="38.5" cy="30" r="2.8" fill="#0078D7" />
      <path
        d="M26 36 Q32 40 38 36"
        stroke="#061B3A"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Ears */}
      <rect x="7" y="26" width="5" height="12" rx="2" fill="#0078D7" />
      <rect x="52" y="26" width="5" height="12" rx="2" fill="#0078D7" />
      {/* Tiny open-book collar */}
      <path d="M18 52c5-2 9-2 14 0 5-2 9-2 14 0v5c-5-2-9-2-14 0-5-2-9-2-14 0v-5Z" fill="#FFB000" stroke="#061B3A" strokeWidth="1.6" />
    </svg>
  );
}

type ChatMessage = {
  id: string;
  sender: "bot" | "user";
  text: string;
  topic?: ChatbotTopic;
  unmatched?: boolean;
};

const GREETING_KEY = "pk-sahayak-greeted";

export function PrakashSahayak() {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(GREETING_KEY) === "1") return;
    } catch {
      return;
    }
    const timer = window.setTimeout(() => {
      setShowGreeting(true);
      try {
        window.sessionStorage.setItem(GREETING_KEY, "1");
      } catch {
        // ignore
      }
    }, CHATBOT_CONFIG.greetingDelayMs);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const replyWithTopic = (topic: ChatbotTopic, userLabel?: string) => {
    const label = userLabel ?? (lang === "hi" ? topic.labelHi : topic.labelEn);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: label },
      {
        id: `b-${Date.now() + 1}`,
        sender: "bot",
        text: lang === "hi" ? topic.answerHi : topic.answerEn,
        topic,
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    setInput("");
    const lower = q.toLowerCase();
    const matched = CHATBOT_CONFIG.topics.find((t) =>
      t.keywords.some((kw) => lower.includes(kw.toLowerCase()))
    );
    if (matched) {
      replyWithTopic(matched, q);
    } else {
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, sender: "user", text: q },
        {
          id: `b-${Date.now() + 1}`,
          sender: "bot",
          text:
            lang === "hi"
              ? "मुझे इस सवाल का पक्का उत्तर नहीं पता। कृपया सीधे कॉल करें, व्हाट्सएप करें, या Write to Us फॉर्म भर दें।"
              : "I don't have a preset answer for that. Please Call, WhatsApp, or send your question via Write to Us.",
          unmatched: true,
        },
      ]);
    }
  };

  const waHref = buildWhatsAppUrl(
    "Hello Pankaj Sir, I have a question from the Prakash Sahayak helper on your website."
  );

  return (
    /* Positioned cleanly ABOVE the sticky mobile bar (bottom-[74px] on mobile, bottom-5 on md+) */
    <div className="fixed bottom-[74px] right-3.5 z-40 flex flex-col items-end gap-2 md:bottom-5 md:right-5 no-print">
      {/* One-time greeting bubble after 15 s */}
      {showGreeting && !open && (
        <div className="relative max-w-[235px] border-2 border-ink bg-sticky px-3.5 py-2.5 text-xs leading-snug text-ink paper-shadow">
          <button
            type="button"
            onClick={() => setShowGreeting(false)}
            aria-label="Dismiss greeting"
            className="absolute right-1.5 top-1 text-ink/60 hover:text-ink"
          >
            <X className="h-3.5 w-3.5" />
          </button>
          <p className="pr-4 font-semibold">
            {lang === "hi" ? CHATBOT_CONFIG.greetingHi : CHATBOT_CONFIG.greetingEn}
          </p>
        </div>
      )}

      {/* Open Helper Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Prakash Sahayak help assistant"
          className="flex h-[min(500px,72vh)] w-[min(340px,calc(100vw-28px))] flex-col border-2 border-ink bg-paper paper-shadow-lg"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b-2 border-ink bg-ink px-3.5 py-2.5 text-paper">
            <div className="flex items-center gap-2">
              <PrakashSahayakMascot className="h-8 w-8 shrink-0" />
              <div className="leading-tight">
                <p className="font-display text-sm font-bold">
                  {lang === "hi" ? CHATBOT_CONFIG.nameHi : CHATBOT_CONFIG.name}
                </p>
                <p className="font-mono text-[9.5px] uppercase tracking-wider text-marigold">
                  {lang === "hi" ? "त्वरित सहायता · नियम आधारित" : "Quick Help · Rule-based"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close helper"
              className="inline-flex h-7 w-7 items-center justify-center border border-paper/30 text-paper hover:bg-paper/15"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Conversation */}
          <div ref={scrollRef} className="flex-1 space-y-2.5 overflow-y-auto p-3 text-xs">
            <div className="border border-ink/20 bg-paper-warm p-2.5 leading-relaxed text-ink">
              {lang === "hi"
                ? "नमस्ते! नीचे किसी विषय पर टैप करें या अपना प्रश्न लिखें।"
                : "Namaste! Tap a topic below or type a short question."}
            </div>

            {messages.map((m) => (
              <div
                key={m.id}
                className={
                  m.sender === "user"
                    ? "ml-8 border border-ink bg-ink px-2.5 py-2 text-paper"
                    : "mr-4 border border-ink/25 bg-white p-2.5 leading-relaxed text-ink whitespace-pre-line"
                }
              >
                <p>{m.text}</p>
                {m.topic?.action && (
                  <div className="mt-2">
                    {m.topic.action.external ? (
                      <a
                        href={m.topic.action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block border-b-2 border-brand-sky font-bold text-brand-blue"
                      >
                        {lang === "hi" ? m.topic.action.labelHi : m.topic.action.labelEn} →
                      </a>
                    ) : (
                      <Link
                        href={m.topic.action.href}
                        onClick={() => setOpen(false)}
                        className="inline-block border-b-2 border-brand-sky font-bold text-brand-blue"
                      >
                        {lang === "hi" ? m.topic.action.labelHi : m.topic.action.labelEn} →
                      </Link>
                    )}
                  </div>
                )}
                {(m.unmatched || m.topic?.unknown) && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <a
                      href={SITE_CONFIG.phonePrimaryHref}
                      className="inline-flex items-center gap-1 border border-ink bg-paper-warm px-2 py-1 text-[11px] font-bold text-ink"
                    >
                      <Phone className="h-3 w-3" /> Call
                    </a>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border border-ink bg-marigold px-2 py-1 text-[11px] font-bold text-ink"
                    >
                      <MessageCircle className="h-3 w-3" /> WhatsApp
                    </a>
                    {m.unmatched && (
                      <Link
                        href="/contact#write-to-us"
                        onClick={() => setOpen(false)}
                        className="inline-flex items-center border border-ink bg-ink px-2 py-1 text-[11px] font-bold text-paper"
                      >
                        Write to Us
                      </Link>
                    )}
                  </div>
                )}
              </div>
            ))}

            {/* Preset quick topics */}
            <div className="pt-1">
              <p className="mb-1.5 font-mono text-[9.5px] uppercase tracking-wider text-graphite">
                {lang === "hi" ? "विषय चुनें" : "Quick Topics"}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {CHATBOT_CONFIG.topics.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => replyWithTopic(t)}
                    className="border border-ink/30 bg-paper px-2 py-1 text-[11px] font-medium text-ink transition-colors hover:border-ink hover:bg-sticky"
                  >
                    {lang === "hi" ? t.labelHi : t.labelEn}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Typed input */}
          <form onSubmit={handleSubmit} className="flex border-t-2 border-ink bg-paper p-2 gap-1.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={lang === "hi" ? "प्रश्न लिखें..." : "Type a question..."}
              aria-label="Type your question"
              className="h-9 flex-1 border border-ink/30 bg-white px-2.5 text-xs text-ink outline-none focus:border-ink"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center border-2 border-ink bg-marigold text-ink hover:bg-marigold-light"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Launcher Button */}
      <button
        type="button"
        onClick={() => {
          setShowGreeting(false);
          setOpen((v) => !v);
        }}
        aria-label={open ? "Close Prakash Sahayak" : "Open Prakash Sahayak help"}
        aria-expanded={open}
        className="flex items-center gap-2 border-2 border-ink bg-paper px-2.5 py-1.5 paper-shadow transition-transform hover:-translate-y-0.5"
      >
        <PrakashSahayakMascot className="h-9 w-9" />
        <span className="hidden pr-1 text-left leading-tight sm:block">
          <span className="block font-display text-xs font-bold text-ink">
            {lang === "hi" ? CHATBOT_CONFIG.nameHi : CHATBOT_CONFIG.name}
          </span>
          <span className="block font-mono text-[9.5px] uppercase tracking-wider text-brand-blue">
            {lang === "hi" ? "मदद?" : "Need help?"}
          </span>
        </span>
      </button>
    </div>
  );
}
