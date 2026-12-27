"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { createWhatsAppUrl } from "@/data/site";

const crane = "8 / 10 / 35 Ton Çift Kırma Vinç";
const recommendations = new Map([
  ["Makine Kaldırma / Taşıma", crane],
  ["Konteyner Taşıma", crane],
  ["İnşaat / Çelik Yapı", crane],
  ["Nakliye", "Vinç & Nakliye Desteği"],
  ["Palet / Depo Yükleme", "Forklift"],
]);

export const jobChoices = [...recommendations.keys()];

function useQuote() {
  const [selection, setSelection] = useState({ job: "", district: "", duration: "" });
  const { job, district, duration } = selection;
  const vehicle = recommendations.get(job);
  const details = [
    job && `İş türü: ${job}`,
    district && `İlçe: ${district}`,
    duration && `Zaman / Süre: ${duration}`,
    vehicle && `Önerilen araç: ${vehicle}`,
  ].filter(Boolean);
  const message = details.length
    ? ["Merhaba, aşağıdaki iş için fiyat alabilir miyim?", ...details].join("\n")
    : undefined;

  return { selection, setSelection, vehicle, whatsappUrl: createWhatsAppUrl(message) };
}

const QuoteContext = createContext<ReturnType<typeof useQuote> | null>(null);

export function QuoteSelectionProvider({ children }: { children: ReactNode }) {
  const quote = useQuote();
  return <QuoteContext.Provider value={quote}>{children}</QuoteContext.Provider>;
}

export function useQuoteSelection() {
  const quote = useContext(QuoteContext);
  if (!quote) throw new Error("QuoteSelectionProvider bulunamadı.");
  return quote;
}
