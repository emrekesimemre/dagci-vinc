import {
  ArrowUpRight, Check, Container, Factory, Forklift, HardHat,
  MessageCircle, Plus, Settings2, Truck,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { createWhatsAppUrl, site } from "@/data/site";

const icons = {
  "vinc-kiralama": Truck,
  "forklift-kiralama": Forklift,
  makine: Settings2,
  konteyner: Container,
  nakliye: Truck,
  insaat: HardHat,
  celik: Factory,
};

export default function ServicesSection() {
  return (
    <section id="hizmetler" className="scroll-mt-24 bg-surface py-14 md:py-20">
      <div className="site-width">
        <ScrollReveal>
          <h2 className="section-heading">Hizmetlerimiz</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {site.equipment.map((item) => {
              const Icon = icons[item.slug];
              return (
                <article key={item.slug} className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                  {/* TODO: Fotoğraf geldiğinde bu şeritte ikonların yerine <img> kullan. */}
                  <div aria-hidden="true" className="bg-tech-grid flex aspect-[4/1] items-center justify-center gap-5 bg-navy px-6 text-signal">
                    <Plus className="size-4 text-white/40" />
                    <span className="grow border-t border-dashed border-white/25" />
                    <Icon className="w-1/7 h-auto" strokeWidth={1.5} />
                    <span className="grow border-t border-dashed border-white/25" />
                    <Plus className="size-4 text-white/40" />
                  </div>
                  <div className="flex grow flex-col p-5 lg:p-8">
                    <h3 className="font-heading text-2xl font-bold lg:text-3xl">{item.name}</h3>
                    <p className="mt-3 leading-relaxed text-slate-600">{item.description}</p>
                    {item.badges.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.badges.map((badge) => (
                          <span key={badge} className="rounded-md border border-signal/40 bg-signal/10 px-3 py-1 text-sm font-bold">
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}
                    <ul className="my-6 space-y-3 text-sm font-medium lg:text-base">
                      {item.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3">
                          <Check aria-hidden="true" className="size-5 shrink-0 text-signal-hover" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <a className="whatsapp-button mt-auto min-h-13 px-2 text-sm lg:text-base"
                      href={createWhatsAppUrl(item.whatsappMessage)}
                      aria-label={`${item.name} için WhatsApp'tan fiyat al`}>
                      <MessageCircle size={20} aria-hidden="true" />
                      WhatsApp&apos;tan Fiyat Al
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <h3 className="mt-14 mb-6 font-heading text-3xl font-bold">Hizmet Alanlarımız</h3>
          <div className="grid grid-cols-1 gap-5 sm:auto-rows-fr sm:grid-cols-2 lg:grid-cols-3">
            {site.workTypes.map((work) => {
              const Icon = icons[work.slug];
              return (
                <article key={work.slug} className="flex flex-col rounded-xl border border-slate-200 bg-white p-6">
                  <Icon aria-hidden="true" className="mb-4 size-8 text-signal-hover" />
                  <h4 className="font-heading text-xl font-bold">{work.name}</h4>
                  <p className="mt-2 mb-5 text-sm leading-relaxed text-slate-600">{work.description}</p>
                  <a className="mt-auto inline-flex w-fit items-center gap-1 text-sm font-bold text-whatsapp hover:text-whatsapp-hover hover:underline"
                    href={createWhatsAppUrl(work.whatsappMessage)}
                    aria-label={`${work.name} için WhatsApp'tan sor`}>
                    WhatsApp&apos;tan Sor <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </article>
              );
            })}
            <article className="bg-tech-grid flex flex-col rounded-xl border border-navy bg-navy p-6 text-white">
              <MessageCircle aria-hidden="true" className="mb-4 size-8 text-signal" />
              <h4 className="font-heading text-xl font-bold">Özel Bir İşiniz mi Var?</h4>
              <p className="mt-2 mb-5 text-sm leading-relaxed text-slate-200">
                Yük, konum ve tarih bilgisini paylaşın; uygun aracı birlikte planlayalım.
              </p>
              <a
                className="mt-auto inline-flex w-fit items-center gap-1 text-sm font-bold text-signal hover:underline"
                href={createWhatsAppUrl("Merhaba, özel bir işim için uygun aracı ve fiyatı görüşebilir miyiz?")}
              >
                WhatsApp’tan Yazın <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </article>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
