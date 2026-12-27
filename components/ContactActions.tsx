import { MessageCircle, Phone } from "lucide-react";
import { createWhatsAppUrl, site } from "@/data/site";

export default function ContactActions({ message }: { message?: string }) {
  return (
    <div className="flex flex-wrap gap-3 text-sm sm:text-base">
      <a href={site.phoneHref} className="call-button min-h-13 grow px-5 sm:grow-0">
        <Phone size={19} aria-hidden="true" /> Hemen Ara
      </a>
      <a href={createWhatsAppUrl(message)} className="whatsapp-button min-h-13 grow px-5 sm:grow-0">
        <MessageCircle size={21} aria-hidden="true" />
        {message ? "WhatsApp'tan Fiyat Al" : "WhatsApp"}
      </a>
    </div>
  );
}
