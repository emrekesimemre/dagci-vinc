import { Clock3, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import { createWhatsAppUrl, site } from "@/data/site";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-tech-grid bg-midnight text-white">
      <div className="site-width grid items-center gap-9 py-10 sm:gap-11 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:py-[clamp(4.5rem,6.5vw,7rem)] xl:gap-12">
        <div>
          <div className="mb-5 flex items-center gap-4 text-xs font-bold sm:mb-6 sm:text-sm">
            <span className="flex items-center gap-2 tracking-[0.1em] text-signal uppercase">
              <MapPin size={17} strokeWidth={2.4} aria-hidden="true" />
              {site.primaryDistrict}, {site.city}
            </span>
            <span className="h-4 w-px bg-white/25" aria-hidden="true" />
            <span className="flex items-center gap-2">
              <Clock3 size={17} className="text-signal" aria-hidden="true" />
              {site.workingHours}
            </span>
          </div>
          <h1
            id="hero-title"
            className="font-heading text-[clamp(2rem,9.6vw,4rem)] leading-[1.055] font-extrabold tracking-[-0.035em] lg:text-[min(4.65vw,4.25rem)]"
          >
            Gönen ve Çevresinde{" "}
            <span className="block text-signal">Vinç &amp; Forklift</span>{" "}
            Kiralama
          </h1>
          <p className="mt-5 text-sm font-bold text-signal sm:text-base">{site.sloganShort}</p>
          <p className="mt-2 max-w-[32rem] text-base leading-relaxed font-medium text-slate-300 sm:text-lg">
            Gönen, Manyas, Biga ve Bandırma&apos;da 8, 10 ve 35 tonluk çift kırma vinç ve forklift kiralıyoruz.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5 text-sm sm:mt-9 sm:gap-4 sm:text-base">
            <a
              href={site.phoneHref}
              className="call-button h-13 grow gap-1.5 px-3 sm:h-14 sm:grow-0 sm:gap-2.5 sm:px-8"
            >
              <Phone className="size-4.5 sm:size-5" strokeWidth={2.3} aria-hidden="true" />
              Hemen Ara
            </a>
            <a
              className="whatsapp-button h-13 grow gap-1.5 px-3 sm:h-14 sm:grow-0 sm:gap-2.5 sm:px-7"
              href={createWhatsAppUrl("Merhaba, vinç veya forklift kiralama için fiyat alabilir miyim?")}
            >
              <MessageCircle className="size-5 sm:size-5.5" strokeWidth={2.3} aria-hidden="true" />
              WhatsApp&apos;tan Fiyat Al
            </a>
          </div>
        </div>

        {/* TODO: Müşteri fotoğrafı geldiğinde 4:3 alanı koruyarak çizimi değiştir. */}
        <div className="crane-frame relative aspect-[4/3] w-full max-w-2xl justify-self-center">
          <Image
            src="/vinc-cizimi.webp"
            alt="Vinç için temsili teknik çizim"
            width={1448}
            height={1086}
            loading="eager"
            fetchPriority="high"
            className="size-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
