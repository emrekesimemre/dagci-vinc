import Link from "next/link";
import LogoLink from "@/components/LogoLink";
import SocialLinks from "@/components/SocialLinks";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { createWhatsAppUrl, navigation, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-tech-grid bg-midnight pb-[calc(5rem+env(safe-area-inset-bottom))] text-sm text-slate-300 md:pb-0">
      <div className="site-width grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1fr_1.15fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <LogoLink className="flex w-fit items-center gap-4 font-heading font-extrabold">
            <span
              aria-hidden="true"
              className="grid size-18 place-items-center rounded-full border-2 border-signal text-3xl text-signal italic"
            >
              ÖV
            </span>
            <p className="text-2xl text-white">
              {site.brandName}
              <span className="block text-xs tracking-[0.3em] text-signal">
                {site.brandSubline}
              </span>
            </p>
          </LogoLink>
          <p className="mt-5 max-w-sm leading-relaxed">
            Balıkesir, Manyas, Biga ve Bandırma&apos;da çift kırma vinç ve forklift
            kiralama hizmeti sunuyoruz.
          </p>
          <div className="mt-4 flex gap-3">
            <SocialLinks />
          </div>
        </div>
        <nav aria-label="Alt menü" className="grid grid-cols-2 gap-5">
          <div>
            <h2 className="mb-4 font-heading text-xl font-bold text-white">
              Menü
            </h2>
            <ul className="space-y-3">
              {navigation.map(({ id, label }) => (
                <li key={id}>
                  <a className="hover:text-signal" href={`/#${id}`}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-heading text-xl font-bold text-white">
              Bölgeler
            </h2>
            <ul className="space-y-3">
              {site.districts.map(({ slug, name }) => (
                <li key={slug}>
                  <a className="hover:text-signal" href={`/${slug}/`}>
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <div>
          <h2 className="mb-4 font-heading text-xl font-bold text-white">
            İletişim
          </h2>
          <address className="space-y-4 not-italic">
            <a
              href={site.phoneHref}
              className="flex items-center gap-3 hover:text-signal"
            >
              <Phone size={17} aria-hidden="true" /> {site.phoneDisplay}
            </a>
            <a
              href={createWhatsAppUrl()}
              className="flex items-center gap-3 hover:text-signal"
            >
              <MessageCircle size={17} aria-hidden="true" /> WhatsApp
            </a>
            <p className="flex gap-3 leading-relaxed">
              <MapPin className="mt-1 size-4.5 shrink-0" aria-hidden="true" />{" "}
              {site.address}
            </p>
            {site.email && (
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 hover:text-signal"
              >
                <Mail size={17} aria-hidden="true" /> {site.email}
              </a>
            )}
          </address>
        </div>
      </div>
      <div className="site-width flex flex-col items-center gap-3 border-t border-white/15 py-6 text-xs md:flex-row md:justify-between">
        <span>© 2026 {site.businessLegalName}</span>
        <Link
          href="/gizlilik-ve-cerez-politikasi/"
          className="hover:text-signal"
        >
          Gizlilik ve Çerez Politikası
        </Link>
        <a
          href="https://github.com/emrekesimemre"
          className="whitespace-nowrap text-xs text-slate-400"
          target="_blank"
          rel="noopener noreferrer"
        >
          Tasarım ve Geliştirme: Emre Kesim
        </a>
      </div>
      <p className="site-width pb-6 text-center text-xs text-slate-400">
        Satış demosudur; firma adı, telefon, adres ve puan bilgileri temsilidir.
      </p>
    </footer>
  );
}
