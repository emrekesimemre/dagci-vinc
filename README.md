# Örnek Vinç

Balıkesir ve çevresinde vinç ve forklift kiralama hizmetlerini tanıtan statik satış demosu. Firma, iletişim ve puan bilgileri temsilidir.

## Geliştirme

`npm ci` ile bağımlılıkları kurun. `npm run dev` ile yerel sunucuyu başlatın.
`npm run lint` ile kodu denetleyin. `npm run build` statik siteyi `out/` dizinine yazar.

## Müşteriye uyarlama

- Marka, iletişim, hizmetler ve ilçe içeriklerini `data/site.ts` içinde düzenleyin. Manyas, Biga ve Bandırma sayfaları bu verilerden üretilir.
- Logo harflerini, görselleri, puan rozetlerini, gizlilik metnini ve alt bilgideki demo notunu gözden geçirin.
- Derlemeden önce `NEXT_PUBLIC_SITE_URL` değerini ayarlayın. Varsayılan adres `https://ornek-vinc-demo.pages.dev`. İsteğe bağlı ölçüm ayarları için `.env.example` dosyasına bakın.
- Canlı yayında sosyal bağlantıları ve LocalBusiness içindeki `sameAs` listesini doğrulanmış profillerle güncelleyin. İndekslemeyi açmak için `app/layout.tsx` ve `app/robots.ts` ayarlarını birlikte değiştirip yeniden derleyin.
