"use client";

import { Menu, Phone, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import LogoLink from "@/components/LogoLink";
import { navigation, site } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  return <HeaderContent key={pathname} />;
}

function HeaderContent() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia("(min-width: 64rem)");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = () => setOpen(false);
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", close);
    window.addEventListener("hashchange", close);
    window.addEventListener("popstate", close);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", close);
      window.removeEventListener("hashchange", close);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b text-white transition-all duration-300 ${
        scrolled && !open
          ? "border-white/15 bg-midnight/95 shadow-lg backdrop-blur-md"
          : "border-white/10 bg-midnight"
      }`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="site-width flex h-18 items-center justify-between gap-4 lg:h-22">
        <LogoLink
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 font-heading"
        >
          <span
            aria-hidden="true"
            className="grid h-10 w-11 -skew-x-9 place-items-center rounded-sm bg-signal text-[1.6rem] leading-none font-extrabold tracking-[-0.06em] text-navy lg:h-11 lg:w-12 lg:text-[1.8rem]"
          >
            ÖV
          </span>
          <span className="leading-none">
            <span className="block text-[1.4rem] font-extrabold tracking-tight lg:text-[1.65rem]">
              {site.brandName}
            </span>
            <span className="mt-1.5 block text-[0.68rem] font-bold tracking-[0.34em] text-signal">
              {site.brandSubline}
            </span>
          </span>
        </LogoLink>
        <button
          type="button"
          ref={toggle}
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
          className="order-last grid size-11 place-items-center rounded-md border border-white/20 lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
        {open && (
          <button
            type="button"
            tabIndex={-1}
            aria-label="Menü dışına tıklayarak kapat"
            className="fixed inset-x-0 top-18 h-[calc(100dvh-4.5rem)] bg-navy/60 backdrop-blur-[2px] lg:hidden"
            onClick={() => setOpen(false)}
          />
        )}
        <nav
          aria-label="Ana menü"
          id="navigation"
          className={`absolute inset-x-0 top-full grid bg-midnight shadow-xl transition-[grid-template-rows,visibility] duration-250 lg:visible lg:static lg:block lg:bg-transparent lg:shadow-none ${
            open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
          }`}
        >
          <div className="flex max-h-[calc(100dvh-4.5rem)] min-h-0 flex-col overflow-y-auto overscroll-contain px-6 lg:max-h-none lg:flex-row lg:items-center lg:gap-5 lg:overflow-visible lg:px-0 xl:gap-8">
            {navigation.map(({ id, label }) => (
              <a
                key={id}
                href={`/#${id}`}
                onClick={() => setOpen(false)}
                className="border-t border-white/10 py-4 text-sm font-semibold transition-colors hover:text-signal lg:border-0 lg:py-2 xl:text-[0.9375rem]"
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
        <div className="ml-auto hidden items-center gap-3 whitespace-nowrap md:flex lg:ml-0 xl:gap-5">
          <a
            href={site.phoneHref}
            className="hidden text-sm font-bold tabular-nums transition-colors hover:text-signal lg:inline-flex xl:text-base"
          >
            {site.phoneDisplay}
          </a>
          <a
            href={site.phoneHref}
            className="call-button h-11 px-4 text-sm lg:h-12 xl:px-6 xl:text-[0.9375rem]"
          >
            <Phone size={18} aria-hidden="true" />
            Hemen Ara
          </a>
        </div>
      </div>
    </header>
  );
}
