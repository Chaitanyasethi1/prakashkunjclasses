"use client";

import React from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

export function StickyMobileBar() {
  const { t } = useLanguage();
  const waHref = buildWhatsAppUrl(
    "Hello Pankaj Sir, I would like to enquire about tuition at Prakash Kunj Education Institute."
  );

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 border-t-2 border-ink-deep bg-paper px-3 py-2 md:hidden no-print"
      style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={SITE_CONFIG.phonePrimaryHref}
          className="flex h-10 items-center justify-center gap-1.5 border-2 border-ink bg-ink text-xs font-bold text-paper active:scale-95 transition-transform"
        >
          <Phone className="h-3.5 w-3.5 text-marigold" />
          <span>{t.stickyMobile.call}</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 items-center justify-center gap-1.5 border-2 border-ink bg-marigold text-xs font-bold text-ink active:scale-95 transition-transform"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>{t.stickyMobile.whatsapp}</span>
        </a>
        <a
          href={SITE_CONFIG.map.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 items-center justify-center gap-1.5 border-2 border-ink bg-paper-warm text-xs font-bold text-ink active:scale-95 transition-transform"
        >
          <MapPin className="h-3.5 w-3.5 text-red-pen" />
          <span>{t.stickyMobile.directions}</span>
        </a>
      </div>
    </div>
  );
}
