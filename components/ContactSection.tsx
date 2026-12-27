import { Camera, Clock3, Mail, MapPin, MessageCircle, Navigation, Phone, Star } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { createWhatsAppUrl, site } from "@/data/site";

const profiles = [
  { icon: Navigation, label: "Yol Tarifi Al", href: site.googleMapsUrl },
  { icon: Camera, label: "Instagram", href: site.instagramUrl },
];

export default function ContactSection() {
  return (
    <section id="iletisim" className="site-width scroll-mt-24 py-14 md:py-20">
      <ScrollReveal>
        <h2 className="section-heading">İletişim</h2>
        <div className="mt-8 grid overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-2">
          <div className="space-y-5 p-6 lg:p-10">
            <a className="flex items-center gap-3 font-heading text-2xl font-bold lg:text-3xl" href={site.phoneHref}>
              <Phone aria-hidden="true" className="text-signal-hover" /> {site.phoneDisplay}
            </a>
            <a className="whatsapp-button min-h-12 px-5 text-sm" href={createWhatsAppUrl()}>
              <MessageCircle size={20} aria-hidden="true" /> WhatsApp
            </a>
            <p className="flex items-center gap-3 border-t border-slate-200 pt-5">
              <Clock3 aria-hidden="true" size={19} /> {site.workingHours}
            </p>
            <address className="flex gap-3 not-italic">
              <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0" /> {site.address}
            </address>
            {site.email && (
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-sm hover:underline lg:text-base">
                <Mail aria-hidden="true" size={19} /> {site.email}
              </a>
            )}
          </div>
          <div className="bg-tech-grid flex flex-col justify-center gap-6 bg-navy p-6 text-white lg:p-10">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-bold">
              Google {site.googleRating} <Star className="size-4 fill-signal text-signal" aria-label="yıldız" />
            </span>
            <h3 className="font-heading text-3xl font-bold">{site.primaryDistrict}, {site.city}</h3>
            <div className="grid gap-3">
              {profiles.map(({ icon: Icon, label, href }) => href ? (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="call-button min-h-12 px-4">
                  <Icon size={18} aria-hidden="true" /> {label}
                </a>
              ) : (
                <span key={label} aria-disabled="true" className="flex flex-wrap items-center gap-2 rounded-lg border border-white/20 px-4 py-3 text-sm font-semibold">
                  <Icon size={18} aria-hidden="true" /> {label}
                  <span className="ml-auto text-xs font-medium text-slate-300">Link teyit ediliyor</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
