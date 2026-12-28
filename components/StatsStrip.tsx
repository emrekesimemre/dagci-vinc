import { BadgeCheck, Forklift, MapPinned, Star } from "lucide-react";
import { serviceAreas, site } from "@/data/site";

const stats = [
  {
    icon: Forklift,
    title: "8 • 10 • 35 Ton",
    description: "Çift Kırma Vinç Seçenekleri",
  },
  {
    icon: MapPinned,
    title: `${serviceAreas.length} Bölge`,
    description: serviceAreas.join(", "),
  },
  {
    icon: BadgeCheck,
    title: (
      <>
        Örnek Puan {site.googleRating}
        <Star aria-label="yıldız" className="size-6 fill-signal text-signal" />
      </>
    ),
    description: "Müşteri Memnuniyeti",
  },
];

export default function StatsStrip() {
  return (
    <section aria-label="Hizmet özeti" className="border-b border-slate-200 bg-white">
      <ul className="site-width grid divide-y divide-slate-200 py-3 md:grid-cols-[1fr_1.2fr_1fr] md:divide-x md:divide-y-0 md:py-10 lg:py-12">
        {stats.map(({ icon: Icon, title, description }) => (
          <li
            key={description}
            className="flex items-center gap-3 py-5 md:flex-col md:justify-center md:py-0 md:text-center lg:flex-row xl:gap-5 lg:text-left"
          >
            <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-signal/10 text-signal lg:size-16">
              <Icon className="size-8 lg:size-9" strokeWidth={1.9} aria-hidden="true" />
            </span>
            <div>
              <p className="flex items-center gap-2 font-heading text-2xl leading-tight font-bold tracking-tight md:justify-center lg:justify-start xl:text-[1.75rem]">
                {title}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-600 xl:text-base">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
