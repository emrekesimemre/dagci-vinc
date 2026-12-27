"use client";

import { jobChoices, useQuoteSelection } from "@/components/QuoteSelectionContext";
import { MessageCircle, Phone } from "lucide-react";
import { serviceAreas, site } from "@/data/site";

const steps = [
  { key: "job", title: "İş türü", choices: jobChoices },
  { key: "district", title: "İlçe", choices: serviceAreas },
  {
    key: "duration",
    title: "Zaman / Süre",
    choices: ["Kısa Süreli / Saatlik", "Tam Gün", "Çok Günlü / Planlı", "Acil Destek"],
  },
] as const;

export default function QuoteSelector() {
  const { selection, setSelection, vehicle, whatsappUrl } = useQuoteSelection();
  const { district, duration } = selection;
  const ready = Boolean(vehicle && district && duration);

  return (
    <section aria-labelledby="quote-title" className="bg-tech-grid bg-midnight py-14 text-white md:py-20">
      <div className="site-width">
        <h2 id="quote-title" className="section-heading">Hangi Araç İşime Yarar?</h2>
        <div className="mt-9 grid gap-9 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div className="space-y-7">
            {steps.map(({ key, title, choices }, index) => (
              <fieldset key={key}>
                <legend className="mb-3 font-heading text-xl font-bold">
                  <span className="mr-3 text-signal">0{index + 1}</span>{title}
                </legend>
                <div className={key === "job"
                  ? "grid grid-cols-2 gap-1.5 sm:grid-cols-6"
                  : "flex flex-wrap gap-2"
                }>
                  {choices.map((choice) => (
                    <label
                      key={choice}
                      className={`flex min-h-11 cursor-pointer items-center rounded-lg border border-white/25 bg-navy py-2 text-sm font-semibold transition-colors hover:border-signal has-checked:border-signal has-checked:bg-signal has-checked:text-navy has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-white ${
                        key === "job"
                          ? "gap-1.5 px-2.5 first:col-span-2 sm:col-span-2 sm:[&:nth-last-child(-n+2)]:col-span-3"
                          : "gap-2 px-3"
                      }`}
                    >
                      <input
                        type="radio"
                        name={key}
                        value={choice}
                        checked={selection[key] === choice}
                        onChange={() => setSelection({ ...selection, [key]: choice })}
                        className="size-4 shrink-0 accent-navy focus-visible:outline-none"
                      />
                      {choice}
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
          <div className="flex flex-col justify-center rounded-xl border border-white/15 bg-navy p-5 sm:p-8">
            <p className="text-xs font-bold tracking-widest text-signal uppercase">Araç önerisi</p>
            <div role="status" aria-atomic="true">
              <h3 className="mt-3 min-h-[2.5em] font-heading text-2xl leading-tight font-bold sm:text-3xl">
                {vehicle ?? "İş türünü seçin"}
              </h3>
              <p className="mt-2 min-h-10 text-sm font-semibold text-slate-200">
                {district || "İlçe seçin"} · {duration || "Süre seçin"}
              </p>
            </div>
            <p className="mt-3 border-t border-white/15 pt-5 text-sm leading-relaxed text-slate-300">
              Kesin araç ve tonaj seçimi yük ağırlığı ve saha fotoğrafına göre telefonda/WhatsApp&apos;ta netleştirilir.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              Daha net fiyat için konum, yaklaşık ağırlık ve saha fotoğrafı paylaşabilirsiniz.
            </p>
            <div className="mt-6 grid gap-3 text-sm">
              <a
                href={ready ? whatsappUrl : undefined}
                aria-disabled={!ready}
                className="whatsapp-button min-h-12 aria-disabled:cursor-not-allowed aria-disabled:bg-slate-600"
              >
                <MessageCircle size={20} aria-hidden="true" />
                WhatsApp&apos;tan Fiyat Al
              </a>
              <a href={site.phoneHref} className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 font-bold transition-colors hover:border-signal hover:text-signal">
                <Phone size={17} aria-hidden="true" />
                Hemen Ara
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
