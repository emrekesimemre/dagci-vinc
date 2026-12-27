import { Camera, ClipboardCheck, HardHat } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const steps = [
  {
    icon: Camera,
    title: "Fotoğraf & Konum Paylaşın",
    text: "Yük/iş bilgisini, ilçeyi ve varsa saha fotoğrafını WhatsApp'tan iletin.",
  },
  {
    icon: ClipboardCheck,
    title: "Uygun Araç & Fiyat Netleşsin",
    text: "İhtiyaca göre vinç tonajı veya forklift planlanıp iş öncesi bilgi paylaşılsın.",
  },
  {
    icon: HardHat,
    title: "Zamanında Saha Desteği",
    text: "Belirlenen saatte Gönen merkezli ekiple güvenli kaldırma ve taşıma başlatılsın.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="site-width bg-white py-14 md:py-20">
      <ScrollReveal>
        <h2 className="section-heading">3 Adımda Hizmet</h2>
        <ol className="mt-10 grid gap-9 lg:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li key={title}>
              <div aria-hidden="true" className="flex items-center gap-4 font-heading text-2xl font-bold">
                <Icon className="size-9 text-signal-hover" />
                <span className="h-px grow bg-slate-200" />
                0{index + 1}
              </div>
              <h3 className="mt-5 font-heading text-2xl font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </ScrollReveal>
    </section>
  );
}
