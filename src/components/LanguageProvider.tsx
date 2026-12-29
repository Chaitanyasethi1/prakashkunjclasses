"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { DICT, type Lang } from "@/config/i18n";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (typeof DICT)[Lang];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("pk-lang");
      if (saved === "hi" || saved === "en") {
        document.documentElement.lang = saved;
        const id = window.requestAnimationFrame(() => setLangState(saved));
        return () => window.cancelAnimationFrame(id);
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
    try {
      window.localStorage.setItem("pk-lang", next);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleLang = () => setLang(lang === "en" ? "hi" : "en");

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: DICT[lang] as unknown as (typeof DICT)[Lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: "en" as Lang,
      setLang: () => {},
      toggleLang: () => {},
      t: DICT.en,
    };
  }
  return ctx;
}
