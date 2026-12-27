"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { createWhatsAppUrl, site } from "@/data/site";

type FaqProps = {
  faqs?: typeof site.faqs;
  district?: string;
};

export default function FaqSection({ faqs = site.faqs, district }: FaqProps) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="sss" className="scroll-mt-24 bg-surface py-14 md:py-20">
      <ScrollReveal>
        <div className="site-width grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div>
            <h2 className="section-heading">Sıkça Sorulan Sorular</h2>
            <p className="mt-4 max-w-md leading-relaxed text-slate-600">
              {district
                ? `${district} için teklif isterken paylaşabileceğiniz yük ve saha bilgileri.`
                : "Araç seçimi, fiyat almak için gereken bilgiler ve çalışma saatleriyle ilgili sorularınızı yanıtladık."}
            </p>
            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
              <p className="font-bold">Farklı bir sorunuz mu var?</p>
              <a href={createWhatsAppUrl(district ? `Merhaba, ${district} için kiralama hakkında bir sorum var.` : "Merhaba, kiralama hizmetlerinizle ilgili bir sorum var.")}
                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-whatsapp hover:text-whatsapp-hover hover:underline">
                <MessageCircle size={20} aria-hidden="true" /> WhatsApp&apos;tan Sorun
              </a>
            </div>
          </div>
          <div className="space-y-3">
            {faqs.map(({ question, answer }, i) => {
              const expanded = active === i;
              const id = `sss-yanit-${i}`;
              return (
                <div key={question} className="rounded-xl border border-slate-200 bg-white px-5">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={id}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left font-bold"
                      onClick={() => setActive(expanded ? null : i)}
                    >
                      {question}
                      <ChevronDown aria-hidden="true" className={`size-5 shrink-0 text-signal-hover transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
                    </button>
                  </h3>
                  <div id={id} aria-hidden={!expanded} className={`grid transition-[grid-template-rows] duration-300 ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="min-h-0 overflow-hidden">
                      <p className="pb-5 leading-relaxed text-slate-600">{answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
