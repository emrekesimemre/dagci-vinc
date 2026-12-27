"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { site } from "@/data/site";

type LogoLinkProps = {
  children: ReactNode;
  className: string;
  onClick?: () => void;
};

export default function LogoLink({ children, className, onClick }: LogoLinkProps) {
  const pathname = usePathname();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    ) return;

    // Klavyeyle odaklanmış bir logoya sonradan tıklandığında halkayı temizle.
    if (event.detail > 0) event.currentTarget.blur();
    onClick?.();
    if (pathname !== "/") return;

    event.preventDefault();
    if (window.location.hash) window.history.replaceState(null, "", "/");

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  }

  return (
    <Link
      href="/"
      onClick={handleClick}
      className={`${className} focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal`}
      aria-label={`${site.businessLegalName} ana sayfa`}
    >
      {children}
    </Link>
  );
}
