import type { Metadata } from "next";
import HowItWorksSection from "@/components/HowItWorksSection";
import QuoteSelector from "@/components/QuoteSelector";
import ServicesSection from "@/components/ServicesSection";
import Hero from "@/components/Hero";
import GallerySection from "@/components/GallerySection";
import DistrictsSection from "@/components/DistrictsSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import StatsStrip from "@/components/StatsStrip";
import JsonLd from "@/components/JsonLd";
import { serviceAreas, site } from "@/data/site";

const title = `Gönen Vinç ve Forklift Kiralama | ${site.brandName}`;
const description = "Gönen, Manyas, Biga ve Bandırma’da 8, 10 ve 35 tonluk çift kırma vinç ve forklift kiralama. İşiniz için telefonla veya WhatsApp üzerinden fiyat alın.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/" },
  openGraph: {
    url: "/", type: "website", locale: "tr_TR",
    siteName: site.businessLegalName, title, description,
  },
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.siteUrl}/#localbusiness`,
  name: site.businessLegalName,
  url: `${site.siteUrl}/`,
  telephone: site.phoneHref.slice(4),
  email: site.email,
  // TODO: Google ve WhatsApp profillerindeki sokak farkını müşteriyle teyit et.
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.split(", 10900")[0],
    addressLocality: site.primaryDistrict,
    addressRegion: site.city,
    postalCode: "10900",
    addressCountry: "TR",
  },
  hasMap: site.googleMapsUrl,
  sameAs: [site.instagramUrl, site.facebookUrl].filter((url) => url.trim()),
  areaServed: serviceAreas,
  // TODO: Gece çalışma koşullarını ve 7/24 hizmet bilgisini teyit et.
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Kiralama ve taşıma hizmetleri",
    itemListElement: [
      ...site.equipment.flatMap(({ name, badges }) =>
        badges.length ? badges.map((badge) => `${badge} ${name}`) : [name]),
      ...site.workTypes.map(({ name }) => name),
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
};

export default function Home() {
  return (
    <main>
      <JsonLd data={localBusiness} />
      <Hero />
      <StatsStrip />
      <ServicesSection />
      <QuoteSelector />
      <HowItWorksSection />
      <GallerySection />
      <DistrictsSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
