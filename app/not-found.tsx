import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ContactActions from "@/components/ContactActions";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı | Gönen DAĞCI VİNÇ",
  alternates: { canonical: "/404/" },
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="bg-tech-grid border-b border-white/10 bg-midnight text-white">
      <div className="site-width flex min-h-[65svh] flex-col items-center justify-center py-16 text-center">
        <p className="font-heading text-8xl font-extrabold text-signal md:text-9xl">404</p>
        <h1 className="mt-5 font-heading text-4xl font-bold">Sayfa bulunamadı</h1>
        <p className="mt-4 mb-8 text-slate-300">Bağlantıyı kontrol edin veya kiralama talebiniz için bize ulaşın.</p>
        <Link href="/" className="mb-8 inline-flex items-center gap-2 font-bold text-signal hover:underline">
          <ArrowLeft size={20} aria-hidden="true" /> Ana Sayfaya Dön
        </Link>
        <ContactActions />
      </div>
    </main>
  );
}
