// TODO: Yayına almadan önce işletme tarafından son kontrol edilmeli (yasal danışmanlık metni değildir).
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import { createWhatsAppUrl, site } from "@/data/site";

export const metadata: Metadata = {
  title: `Gizlilik ve Çerez Politikası | ${site.businessLegalName}`,
  description: "İletişim bilgilerinizin kullanımı, barındırma kayıtları, reklam ölçümü ve çerez tercihleri hakkında bilgi alın.",
  alternates: { canonical: "/gizlilik-ve-cerez-politikasi/" },
};

export default function PrivacyPage() {
  return (
    <main>
      <div className="bg-tech-grid bg-midnight py-12 text-white md:py-16">
        <div className="site-width">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-signal">
            <ArrowLeft size={17} aria-hidden="true" /> Ana Sayfa
          </Link>
          <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            Gizlilik ve Çerez Politikası
          </h1>
        </div>
      </div>
      <div className="site-width grid items-start gap-10 py-14 lg:grid-cols-[1.7fr_1fr] lg:gap-16 lg:py-20">
        <article className="max-w-3xl space-y-5 leading-7 text-slate-700 [&_h2]:mt-9 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-navy [&_a]:underline">
          <p>Bu sayfa, {site.businessLegalName} sitesini ziyaret ettiğinizde veya teklif istediğinizde hangi bilgilerin ne amaçla kullanılabileceğini açıklar.</p>
          <h2>İletişim ve teklif talepleri</h2>
          <p>
            “Hemen Ara” telefon uygulamanızı, e-posta bağlantısı posta uygulamanızı açar.
            {" "}<a href={createWhatsAppUrl()}>WhatsApp</a> bağlantısı sizi WhatsApp’a yönlendirir.
            Araç seçiminde belirttiğiniz iş türü, ilçe ve süre, bağlantıya hazır mesaj olarak eklenir.
            Mesajı göndermeden önce düzenleyebilirsiniz. WhatsApp’ın kendi gizlilik koşulları geçerlidir.
          </p>
          <p>
            Bizimle paylaştığınız iletişim bilgilerini, konumu ve saha fotoğraflarını
            talebinizi yanıtlamak, teklif hazırlamak ve hizmeti planlamak için kullanırız.
            Lütfen fotoğraflara iş için gerekmeyen kişisel bilgileri dahil etmeyin.
          </p>
          <h2>Barındırma ve erişim kayıtları</h2>
          <p>
            Site statik dosyalardan oluşur. Barındırma hizmetini sağlayan kuruluş,
            sayfaları iletmek, hataları incelemek ve güvenliği sağlamak için IP adresi,
            istenen sayfa, erişim zamanı ve tarayıcı bilgisi gibi teknik verileri işleyebilir.
          </p>
          <h2>Analiz ve reklam çerezleri</h2>
          <p>
            Çerezler, tarayıcınızın cihazınızda sakladığı küçük veri dosyalarıdır.
            Google Analytics ve Google Ads ölçümü yalnızca işletme bu araçları etkinleştirdiğinde
            devreye girer. Google etiketi yapılandırılmadığında site bu araçları yüklemez ve
            bu araçlara ait çerezleri oluşturmaz.
          </p>
          <p>
            Ölçüm etkinleştirilirse ziyaretler ve telefon veya WhatsApp bağlantılarına
            tıklamalar, reklamların etkisini değerlendirmek için Google’a iletilebilir.
            Tıklama kaydı, görüşmenin gerçekleştiğini ya da teklif aldığınızı göstermez.
          </p>
          <h2>Tercihleriniz ve başvurularınız</h2>
          <p>
            Tarayıcınızın gizlilik ayarlarından çerezleri silebilir veya engelleyebilirsiniz.
            Bilgilerinizin kullanımı hakkında soru sormak, düzeltme ya da silme talebinde
            bulunmak için veri sorumlusuna ulaşabilirsiniz.
          </p>
        </article>
        <aside className="rounded-xl border border-slate-200 bg-surface p-6 md:p-8">
          <h2 className="section-heading text-2xl md:text-2xl">Veri sorumlusu</h2>
          <address className="mt-6 space-y-5 text-sm leading-relaxed not-italic">
            <strong>{site.businessLegalName} (Demo)</strong>
            <p className="flex gap-3"><MapPin className="size-5 shrink-0" aria-hidden="true" />{site.address}</p>
            <a href={site.phoneHref} className="flex items-center gap-3 hover:underline">
              <Phone size={18} aria-hidden="true" />{site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:underline">
              <Mail size={18} aria-hidden="true" />{site.email}
            </a>
          </address>
        </aside>
      </div>
    </main>
  );
}
