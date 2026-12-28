type WorkType = {
  slug: "makine" | "konteyner" | "nakliye" | "insaat" | "celik";
  name: string;
  description: string;
  whatsappMessage: string;
};

type Equipment = Omit<WorkType, "slug"> & {
  slug: "vinc-kiralama" | "forklift-kiralama";
  badges: string[];
  features: string[];
};

type Service = {
  slug: Equipment["slug"];
  name: string;
};

export type District = {
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  introParagraphs: [string, string];
  commonJobs: [string, string, string, string];
  distanceNote: string;
  faqs: [Faq, Faq, Faq];
  whatsappMessage: string;
  meta: { title: string; description: string };
};

type Faq = { question: string; answer: string };

type Site = {
  siteUrl: string;
  brandName: string;
  businessLegalName: string;
  brandSubline: string;
  sloganShort: string;
  sloganCorporate: string;
  city: string;
  primaryDistrict: string;
  phoneDisplay: string;
  phoneHref: `tel:+${string}`;
  whatsappNumber: string;
  email: string;
  address: string;
  workingHours: string;
  googleRating: string;
  instagramUrl: string;
  facebookUrl: string;
  googleMapsUrl: string;
  services: Service[];
  equipment: Equipment[];
  workTypes: WorkType[];
  districts: District[];
  gallery: { src: string; alt: string }[];
  faqs: Faq[];
};

export const site: Site = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") || "https://ornek-vinc-demo.pages.dev",
  brandName: "ÖRNEK VİNÇ",
  businessLegalName: "Örnek Vinç",
  brandSubline: "VİNÇ & FORKLİFT",
  sloganShort: "Güvenilir kaldırma, hızlı saha desteği.",
  sloganCorporate: "Planlı çalışma, güvenli ekipman, zamanında teslim.",
  city: "Balıkesir",
  primaryDistrict: "Merkez",
  phoneDisplay: "0500 000 00 00",
  phoneHref: "tel:+905000000000",
  whatsappNumber: "905000000000",
  email: "info@ornekvinc.example",
  address: "Örnek Mah. Sanayi Cad. No: 10, Balıkesir",
  workingHours: "7/24 Hizmet",
  googleRating: "5,0",
  instagramUrl: "https://www.instagram.com/",
  facebookUrl: "https://www.facebook.com/",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Bal%C4%B1kesir",
  services: [
    { slug: "vinc-kiralama", name: "Vinç Kiralama" },
    { slug: "forklift-kiralama", name: "Forklift Kiralama" },
  ],
  equipment: [
    {
      slug: "vinc-kiralama",
      name: "Çift Kırma Vinç Kiralama",
      badges: ["8 Ton", "10 Ton", "35 Ton"],
      description: "Ağır yük ve şantiye işleri için çift kırma vinç desteği sunuyoruz.",
      features: ["Makine kaldırma ve taşıma", "Konteyner taşıma", "Şantiyede yük kaldırma"],
      whatsappMessage: "Merhaba, çift kırma vinç kiralamak istiyorum. Uygun tonaj ve fiyat hakkında bilgi alabilir miyim?",
    },
    {
      slug: "forklift-kiralama",
      name: "Forklift Kiralama",
      badges: [],
      description: "Depo ve fabrika içindeki paletli yüklerinizi forkliftle taşıyoruz.",
      features: ["Paletli yük indirme ve bindirme", "Depo içi taşıma", "Fabrika içi taşıma"],
      whatsappMessage: "Merhaba, forklift kiralamak istiyorum. Kaldırma kapasitesi ve fiyat hakkında bilgi alabilir miyim?",
    },
  ],
  workTypes: [
    {
      slug: "makine",
      name: "Makine Kaldırma ve Taşıma",
      description: "Makinelerin kaldırılmasına ve yeni konumlarına taşınmasına destek veriyoruz.",
      whatsappMessage: "Merhaba, makine kaldırma ve taşıma işi için fiyat alabilir miyim?",
    },
    {
      slug: "konteyner",
      name: "Konteyner Taşıma",
      description: "Konteynerleri vinçle kaldırıp sahada belirlenen yere yerleştiriyoruz.",
      whatsappMessage: "Merhaba, konteyner taşıma için fiyat alabilir miyim?",
    },
    {
      slug: "nakliye",
      name: "Nakliye",
      description: "Yükünüzün alınacağı ve teslim edileceği konumlara göre nakliyeyi planlıyoruz.",
      whatsappMessage: "Merhaba, nakliye için fiyat alabilir miyim?",
    },
    {
      slug: "insaat",
      name: "İnşaat Vinç Çalışmaları",
      description: "Şantiyede yapı malzemelerini vinçle çalışma noktasına kaldırıyoruz.",
      whatsappMessage: "Merhaba, şantiyedeki vinç çalışması için fiyat alabilir miyim?",
    },
    {
      slug: "celik",
      name: "Projeli Çelik Yapılar",
      description: "Çelik yapı projelerinde parçaların kaldırılmasına destek veriyoruz.",
      whatsappMessage: "Merhaba, çelik yapı projem için vinç desteği ve fiyat bilgisi alabilir miyim?",
    },
  ],
  districts: [
    {
      slug: "manyas-vinc-kiralama",
      name: "Manyas",
      seoTitle: "Manyas Vinç ve Forklift Kiralama | Örnek Vinç",
      seoDescription: "Manyas’ta tarım makineleri, silo parçaları ve konteynerler için çift kırma vinç, depo yükleri için forklift kiralama ve sevk planlaması.",
      heroTitle: "Manyas Vinç ve Forklift Kiralama",
      heroSubtitle: "Tarla yolundan depo kapısına kadar çalışma alanını birlikte değerlendirelim. Makineniz, konteyneriniz veya paletli yükünüz için uygun aracı planlayalım.",
      introParagraphs: [
        "Balıkesir’in Manyas ilçesinde kırsal bir yapıya makine götürürken son dönemeç, giriş kapısı veya avlunun genişliği araç seçimini etkileyebilir. Konumla birlikte yoldan girişe doğru çekilmiş bir fotoğraf göndermeniz, aracın yükü nereden alacağını değerlendirmemize yardımcı olur.",
        "Silo parçası kaldırılacaksa parçanın ölçülerini ve yerleştirileceği noktayı bilmemiz gerekir. Depoya gelen paletlerin indirilmesinde ise palet başına ağırlık, zemin ve kapı açıklığı üzerinden forklift ihtiyacını görüşebiliriz.",
      ],
      commonJobs: [
        "Tarım makinesini nakliye aracından indirme",
        "Depo ve silo parçalarını montaj noktasına kaldırma",
        "Kırsal yapıların yanına konteyner yerleştirme",
        "Paletli tarım malzemelerini forkliftle depoya taşıma",
      ],
      distanceNote: "Köy veya mahalle adını ve son yol ayrımının konumunu paylaşın. Merkez’den çıkış saatini yol ve saha durumuna göre birlikte netleştirelim.",
      faqs: [
        { question: "Manyas’ta köy adresi için konum yeterli mi?", answer: "Konumun yanında dar geçitleri, varsa alternatif girişi ve yolun son bölümünü tarif etmeniz sevk planını kolaylaştırır." },
        { question: "Silo parçası için hangi ölçüleri iletmeliyim?", answer: "Parçanın boyutlarını, ağırlığını ve yerleştirileceği yüksekliği paylaşın. Vinç ile silo arasındaki alanı gösteren bir fotoğraf da ekleyebilirsiniz." },
        { question: "Depomun içine forklift girebilir mi?", answer: "Kapının net genişliği ve yüksekliğiyle içerideki dönüş alanını iletin. Palet ölçüleriyle birlikte girişin uygunluğunu değerlendirelim." },
      ],
      whatsappMessage: "Merhaba, Manyas'ta vinç kiralamak için fiyat alabilir miyim?",
      meta: {
        title: "Manyas Vinç Kiralama | Örnek Vinç",
        description: "Manyas’ta vinç kiralama için işin yapılacağı konumu ve tarihi paylaşarak fiyat alın.",
      },
    },
    {
      slug: "biga-vinc-kiralama",
      name: "Biga",
      seoTitle: "Biga Vinç Kiralama ve Nakliye | Çift Kırma Vinç",
      seoDescription: "Çanakkale Biga’da sanayi ve ticari şantiyeler için 8, 10 ve 35 tonluk çift kırma vinç seçeneklerini, çelik montajı ve nakliyeyi görüşün.",
      heroTitle: "Biga Vinç Kiralama ve Nakliye",
      heroSubtitle: "Sanayi tesisleri ve ticari şantiyelerde çelik yapı elemanlarının sevkini, indirilmesini ve montaj sırasını aynı iş programında ele alıyoruz.",
      introParagraphs: [
        "Çanakkale’nin Biga ilçesindeki bir çelik yapı projesi için teklif isterken montaj planındaki kaldırma sırasını paylaşabilirsiniz. İlk kurulacak kolon ile son yerleştirilecek kirişin ağırlığı ve çalışma mesafesi farklı olabilir.",
        "8, 10 ve 35 tonluk çift kırma vinç seçeneklerini değerlendirirken parçanın nereden alınıp nereye bırakılacağını soruyoruz. Nakliye de gerekiyorsa yükleme adresini ve şantiyenin malzeme kabul saatlerini teklife dahil ediyoruz.",
      ],
      commonJobs: [
        "Projeli çelik yapılarda kolon ve kiriş kaldırma",
        "Ticari şantiyelerde yapı malzemesi indirme",
        "Sanayi tesislerine makine nakliyesi",
        "Şantiye konteynerlerini yükleme ve yerleştirme",
      ],
      distanceNote: "Biga’daki montaj ekibinin sahaya giriş saati belliyse teklif aşamasında bildirin. Nakliye ve vinç için uygun saatleri ayrı ayrı teyit edelim.",
      faqs: [
        { question: "Biga’daki çelik montajı için proje çizimi gönderebilir miyim?", answer: "Evet. Parçanın konumunu, ölçülerini ve montaj kotunu gösteren ilgili kesiti, parça ağırlığıyla birlikte iletebilirsiniz." },
        { question: "8, 10 veya 35 tonluk vinçlerden hangisini istemeliyim?", answer: "Talebinizde yük ağırlığını, kaldırma mesafesini ve çalışma yüksekliğini belirtin. Uygun tonajı saha bilgilerini inceledikten sonra görüşelim." },
        { question: "Nakliye ve şantiyede indirme için tek teklif isteyebilir miyim?", answer: "İki işi aynı mesajda belirtebilirsiniz. Yükleme adresini, Biga’daki teslim noktasını ve istenen indirme sırasını ekleyin." },
      ],
      whatsappMessage: "Merhaba, Biga'da vinç kiralamak istiyorum. Fiyat bilgisi paylaşabilir misiniz?",
      meta: {
        title: "Biga Vinç Kiralama | Örnek Vinç",
        description: "Biga’da planladığınız iş için vinç kiralama seçeneklerini ve uygun tarihleri Örnek Vinç ile görüşün.",
      },
    },
    {
      slug: "bandirma-vinc-kiralama",
      name: "Bandırma",
      seoTitle: "Bandırma Forklift ve Vinç Kiralama | Örnek Vinç",
      seoDescription: "Bandırma’daki fabrika, depo ve lojistik sahalarında palet indirme, makine taşıma ve konteyner yerleştirme için forklift veya vinç talep edin.",
      heroTitle: "Bandırma Vinç ve Forklift Kiralama",
      heroSubtitle: "Depoda palet boşaltma, fabrikada makine taşıma veya lojistik sahasında konteyner kaldırma için yükünüzü ve teslim saatini paylaşın.",
      introParagraphs: [
        "Bandırma’daki deponuza bir sevkiyat mı geliyor? Araçtan inecek palet sayısı ve en ağır paletin ağırlığı teklif için iyi bir başlangıçtır. Rampadan raf koridoruna kadar izlenecek yolu da bilirsek forkliftle yapılacak taşımanın kapsamını belirleyebiliriz.",
        "Bir üretim makinesinin yerini değiştirirken başlangıç ve bitiş noktalarını ayrı ayrı inceliyoruz. Açık sahadan fabrika içine geçişte vinçle indirme ve içeride taşıma farklı aşamalar olabilir. İki noktanın fotoğrafları bu ayrımı yapmamızı kolaylaştırır.",
      ],
      commonJobs: [
        "Lojistik depolarında paletli yük boşaltma",
        "Forkliftle mal kabul alanından depoya taşıma",
        "Fabrika makinelerini kaldırma ve yer değiştirme",
        "Konteynerleri araçtan indirip sahaya yerleştirme",
      ],
      distanceNote: "Depoda randevulu mal kabulü varsa saat aralığını ve kullanılacak kapıyı belirtin. Sevki aracın geliş programına göre planlayalım.",
      faqs: [
        { question: "Bandırma’da palet boşaltma için toplam yükü yazmam yeterli mi?", answer: "Palet sayısını, tek paletin en yüksek ağırlığını ve ölçülerini de paylaşın. Yüklerin aynı noktaya mı yoksa farklı bölümlere mi gideceğini belirtin." },
        { question: "Fabrikada makine yer değişikliği için ne paylaşmalıyım?", answer: "Makinenin ölçülerini, geçiş kapılarını ve yeni yerini gösteren fotoğrafları iletin. Üretime ara verilebilecek zaman dilimini birlikte değerlendirelim." },
        { question: "Konteyner indirme talebinde hangi saha bilgileri gerekir?", answer: "Konteynerin ölçülerini, dolu veya boş olduğunu ve toplam ağırlığını bildirin. Teslim aracının duracağı yerle bırakma noktasını fotoğrafta işaretleyebilirsiniz." },
      ],
      whatsappMessage: "Merhaba, Bandırma'daki işim için vinç kiralama teklifi alabilir miyim?",
      meta: {
        title: "Bandırma Vinç Kiralama | Örnek Vinç",
        description: "Bandırma’daki vinç kiralama ihtiyacınız için telefon veya WhatsApp üzerinden teklif isteyin.",
      },
    },
  ],
  gallery: [],
  faqs: [
    {
      question: "Hangi ilçelerde hizmet veriyorsunuz?",
      answer: "Balıkesir, Manyas, Biga ve Bandırma’da vinç ve forklift kiralama hizmeti veriyoruz.",
    },
    {
      question: "Fiyat almak için hangi bilgileri paylaşmalıyım?",
      answer: "İşin yapılacağı konumu, tarihi, taşınacak yükü ve varsa tahmini ağırlığını paylaşabilirsiniz.",
    },
    {
      question: "İşim için vinç mi, forklift mi kiralamalıyım?",
      answer: "Yükün boyutlarını ve çalışma alanını tarif ederek uygun araç hakkında bilgi alabilirsiniz.",
    },
    {
      question: "Gece çalışması için nasıl planlama yapabilirim?",
      answer: "İstediğiniz tarih ve saat için uygunluğu ve ücret koşullarını telefonla sorabilirsiniz.",
    },
  ],
};

export const serviceAreas = [
  site.primaryDistrict,
  ...site.districts.map(({ name }) => name),
];

export const navigation = [
  { id: "hizmetler", label: "Hizmetlerimiz" },
  { id: "galeri", label: "Galeri" },
  { id: "bolgeler", label: "Hizmet Bölgeleri" },
  { id: "sss", label: "SSS" },
  { id: "iletisim", label: "İletişim" },
];

export function createWhatsAppUrl(message?: string) {
  const url = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${url}?text=${encodeURIComponent(message)}` : url;
}
