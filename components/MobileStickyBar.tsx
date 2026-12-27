"use client";

import { MessageCircle, Phone } from "lucide-react";
import { useQuoteSelection } from "@/components/QuoteSelectionContext";
import { site } from "@/data/site";

export default function MobileStickyBar() {
  const { whatsappUrl } = useQuoteSelection();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 bg-midnight pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_#0b1b2b24] md:hidden">
      <a className="call-button h-15 rounded-none" href={site.phoneHref}>
        <Phone size={20} aria-hidden="true" />
        Hemen Ara
      </a>
      <a className="whatsapp-button h-15 rounded-none" href={whatsappUrl}>
        <MessageCircle size={22} aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  );
}
