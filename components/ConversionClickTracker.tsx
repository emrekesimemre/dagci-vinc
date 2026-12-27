"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (command: "event", name: string, params?: { send_to: string }) => void;
  }
}

export default function ConversionClickTracker() {
  useEffect(() => {
    function track(event: MouseEvent) {
      if (typeof window.gtag !== "function" || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href^="tel:"], a[href*="wa.me/"]');
      if (!link) return;

      const phone = link.protocol === "tel:";
      if (!phone && link.hostname !== "wa.me") return;
      const target = phone
        ? process.env.NEXT_PUBLIC_GOOGLE_ADS_PHONE_SEND_TO?.trim()
        : process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_SEND_TO?.trim();

      window.gtag("event", phone ? "phone_click" : "whatsapp_click");
      if (target) window.gtag("event", "conversion", { send_to: target });
    }

    document.addEventListener("click", track, true);
    return () => document.removeEventListener("click", track, true);
  }, []);

  return null;
}
