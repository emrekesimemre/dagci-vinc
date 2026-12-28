import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight, MapPin } from "lucide-react";
import { equipmentIcons } from "@/components/equipmentIcons";
import ContactActions from "@/components/ContactActions";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import { site } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return site.districts.map(({ slug }) => ({ slug }));
}

function getDistrict(slug: string) {
  return site.districts.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug, seoTitle: title, seoDescription: description } = getDistrict((await params).slug);
  const url = `/${slug}/`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", locale: "tr_TR", siteName: site.businessLegalName,
      url, title, description,
    },
  };
}

export default async function DistrictPage({ params }: PageProps<"/[slug]">) {
  const district = getDistrict((await params).slug);
  const { name, slug, heroTitle, heroSubtitle, whatsappMessage } = district;
  const url = `${site.siteUrl}/${slug}/`;
  const label = `${name} Vinç Kiralama`;
  const links = [
    { href: "/", text: "Balıkesir (Ana Sayfa)" },
    ...site.districts.filter((d) => d.slug !== slug).map((d) => ({
      href: `/${d.slug}/`, text: `${d.name} Vinç Kiralama`,
    })),
  ];

  return (
    <main>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${site.siteUrl}/` },
          { "@type": "ListItem", position: 2, name: label, item: url },
        ],
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: heroTitle, description: district.seoDescription, url,
        serviceType: site.services.map((service) => service.name),
        areaServed: { "@type": "AdministrativeArea", name },
        provider: { "@id": `${site.siteUrl}/#localbusiness` },
      }} />
      <section className="bg-tech-grid bg-midnight text-white">
        <div className="site-width pt-7 pb-14 md:pb-20">
          <nav aria-label="Sayfa yolu" className="flex items-center gap-2 text-xs text-slate-300 sm:text-sm">
            <Link href="/" className="hover:text-signal">Ana Sayfa</Link>
            <ChevronRight size={15} aria-hidden="true" />
            <span aria-current="page">{label}</span>
          </nav>
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
            <div>
              <h1 className="font-heading text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl xl:text-6xl">
                <span className="text-signal">{name}</span>{heroTitle.slice(name.length)}
              </h1>
              <p className="mt-5 mb-8 max-w-2xl leading-relaxed text-slate-300 sm:text-lg">{heroSubtitle}</p>
              <ContactActions message={whatsappMessage} />
            </div>
            <div className="rounded-xl border border-white/15 bg-navy p-6 md:p-8">
              <h2 className="font-heading text-2xl font-bold">Öne çıkan işler</h2>
              <ul className="mt-3 divide-y divide-white/10 text-sm">
                {district.commonJobs.map((job) => (
                  <li key={job} className="flex gap-3 py-3 leading-relaxed">
                    <Check className="size-5 shrink-0 text-signal" aria-hidden="true" />{job}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="site-width grid gap-10 py-14 md:py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div className="space-y-5">
          <h2 className="section-heading">{name} için iş planı</h2>
          {district.introParagraphs.map((paragraph) => (
            <p key={paragraph} className="leading-7 text-slate-600">{paragraph}</p>
          ))}
          <p className="flex gap-3 rounded-lg bg-signal/10 p-5 text-sm leading-relaxed">
            <MapPin className="size-5 shrink-0 text-signal-hover" aria-hidden="true" />
            {district.distanceNote}
          </p>
        </div>
        <div className="space-y-4">
          {site.equipment.map((item) => {
            const Icon = equipmentIcons[item.slug];
            return (
              <article key={item.slug} className="rounded-xl border border-slate-200 p-6">
                <h3 className="flex items-center gap-3 font-heading text-xl font-bold">
                  <Icon className="shrink-0 text-signal-hover" aria-hidden="true" />{item.name}
                </h3>
                {item.badges.length > 0 && <p className="mt-3 text-sm font-bold">{item.badges.join(" • ")}</p>}
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>
      <FaqSection faqs={district.faqs} district={name} />
      <nav aria-label="Diğer hizmet bölgeleri" className="site-width flex flex-wrap justify-between gap-6 py-10">
        {links.map(({ href, text }) => (
          <Link key={href} href={href} className="flex items-center gap-2 font-bold hover:underline">
            {text}<ArrowRight size={18} className="text-signal-hover" aria-hidden="true" />
          </Link>
        ))}
      </nav>
      <section className="bg-navy py-12 text-white">
        <div className="site-width flex flex-wrap items-center justify-between gap-6">
          <h2 className="font-heading text-3xl font-bold">{name} için teklif alın</h2>
          <ContactActions message={whatsappMessage} />
        </div>
      </section>
    </main>
  );
}
