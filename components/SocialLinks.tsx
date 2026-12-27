import { site } from "@/data/site";

const profiles = [
  {
    name: "Instagram",
    href: site.instagramUrl,
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.25" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
      </g>
    ),
  },
  {
    name: "Facebook",
    href: site.facebookUrl,
    icon: (
      <path fill="currentColor" d="M14 22v-9h3l.5-3.5H14V7.4c0-1.2.4-1.9 2-1.9h1.8V2.3A19 19 0 0 0 15 2c-3 0-5 1.8-5 5v2.5H7V13h3v9h4Z" />
    ),
  },
];

export default function SocialLinks({ showLabels = false }: { showLabels?: boolean }) {
  return profiles.map(({ name, href, icon }) => href.trim() && (
    <a
      key={name}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${site.businessLegalName} ${name} profili (yeni sekmede açılır)`}
      className={showLabels
        ? "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/20 bg-midnight/40 text-sm font-semibold text-white transition-colors hover:border-signal hover:text-signal"
        : "grid size-11 place-items-center rounded-lg border border-white/20 text-white transition-colors hover:border-signal hover:text-signal"}
    >
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">{icon}</svg>
      {showLabels && name}
    </a>
  ));
}
