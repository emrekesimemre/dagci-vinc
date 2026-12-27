import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { createWhatsAppUrl, site } from "@/data/site";

export default function DistrictsSection() {
  return (
    <section id="bolgeler" className="site-width scroll-mt-24 py-14 md:py-20">
      <ScrollReveal>
        <h2 className="section-heading">Hizmet Bölgelerimiz</h2>
        <div className="bg-tech-grid mt-8 flex flex-wrap items-center justify-between gap-6 rounded-xl bg-navy p-6 text-white md:p-9">
          <h3 className="flex items-center gap-3 font-heading text-2xl font-bold md:text-3xl">
            <MapPin className="text-signal" aria-hidden="true" />
            {site.primaryDistrict} (Merkez)
          </h3>
          <div className="flex grow flex-wrap gap-3 text-sm sm:grow-0">
            <a href={site.phoneHref} className="call-button h-12 grow px-5">
              <Phone size={18} aria-hidden="true" /> Hemen Ara
            </a>
            <a href={createWhatsAppUrl("Merhaba, Gönen'de vinç veya forklift kiralamak için fiyat alabilir miyim?")} className="whatsapp-button h-12 grow px-5">
              <MessageCircle size={20} aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {site.districts.map(({ name, slug, meta }) => (
            <a key={slug} href={`/${slug}/`} className="group flex flex-col rounded-xl border border-slate-200 p-6 transition-colors hover:border-signal">
              <h3 className="flex items-center gap-2 font-heading text-2xl font-bold">
                <MapPin className="size-5 text-signal-hover" aria-hidden="true" /> {name}
              </h3>
              <p className="mt-3 mb-6 text-sm leading-relaxed text-slate-600">{meta.description}</p>
              <span className="mt-auto flex items-center gap-2 text-sm font-bold">
                Hizmeti İncele <ArrowRight aria-hidden="true" className="size-5 text-signal-hover transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
