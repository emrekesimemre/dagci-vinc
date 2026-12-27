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
  googleMapsUrl: string | null;
  services: Service[];
  equipment: Equipment[];
  workTypes: WorkType[];
  districts: District[];
  gallery: { src: string; alt: string }[];
  faqs: Faq[];
};

export const site: Site = {
  // TODO: Alan adı alındığında www ve sondaki / olmadan kesin adresi yaz.
  siteUrl: "https://gonendagcivinc.com",
  brandName: "DAĞCI VİNÇ",
  businessLegalName: "Gönen DAĞCI VİNÇ",
  brandSubline: "GÖNEN",
  sloganShort: "Yükünüzü hafife alıyoruz.",
  sloganCorporate: "Sağlam hizmet, sağlam ekipman, sağlam iş gücü.",
  city: "Balıkesir",
  primaryDistrict: "Gönen",
  phoneDisplay: "0531 346 78 98",
  phoneHref: "tel:+905313467898",
  whatsappNumber: "905313467898", // TODO: WhatsApp numarasının aynı olduğunu teyit et.
  email: "dagcivinc@hotmail.com", // TODO: sitede açıkça gösterilsin mi yoksa gizlensin mi teyit edilecek
  // TODO: Adresi müşteriden teyit et. Google profili "Gündoğdu, 235. Sk., 10900 Gönen/Balıkesir",
  // WhatsApp profili "Gündoğdu, 261. Sk. No:71, 10900 Gönen/Balıkesir".
  address: "Gündoğdu, 235. Sk., 10900 Gönen/Balıkesir",
  // TODO: Google İşletme Profilinde "24 saat açık" görünüyor.
  // Gece çalışma ve ek ücret koşullarını müşteriden teyit et.
  workingHours: "7/24 Hizmet",
  googleRating: "5,0",
  instagramUrl: "https://www.instagram.com/dagcivinc/",
  facebookUrl: "https://www.facebook.com/gonendagcivinc/",
  googleMapsUrl: null, // TODO: Google Haritalar işletme profil bağlantısını ekle.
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
      // TODO: Araç sayısını, bom uzunluğunu, erişim yüksekliğini ve sepetli vinç/aparat durumunu teyit et.
    },
    {
      slug: "forklift-kiralama",
      name: "Forklift Kiralama",
      badges: [],
      description: "Depo ve fabrika içindeki paletli yüklerinizi forkliftle taşıyoruz.",
      features: ["Paletli yük indirme ve bindirme", "Depo içi taşıma", "Fabrika içi taşıma"],
      whatsappMessage: "Merhaba, forklift kiralamak istiyorum. Kaldırma kapasitesi ve fiyat hakkında bilgi alabilir miyim?",
      // TODO: Araç sayısını ve kaldırma kapasitesini teyit et.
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
      // TODO: Sitede aktif olarak öne çıkarılacak mı teyit et.
      slug: "celik",
      name: "Projeli Çelik Yapılar",
      description: "Çelik yapı projelerinde parçaların kaldırılmasına destek veriyoruz.",
      whatsappMessage: "Merhaba, çelik yapı projem için vinç desteği ve fiyat bilgisi alabilir miyim?",
    },
  ],
  // TODO: Operatör, sertifika ve deneyim bilgilerini teyit et.
  districts: [
    {
      slug: "manyas-vinc-kiralama",
      name: "Manyas",
      seoTitle: "Manyas Vinç ve Forklift Kiralama | Gönen DAĞCI VİNÇ",
      seoDescription: "Manyas'ta tarım makineleri, silo parçaları ve konteynerler için çift kırma vinç, depo yükleri için forklift kiralama ve sevk planlaması.",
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
      // TODO: Manyas için gerçek sevk koşullarını ve süreyi teyit et.
      distanceNote: "Köy veya mahalle adını ve son yol ayrımının konumunu paylaşın. Gönen’den çıkış saatini yol ve saha durumuna göre birlikte netleştirelim.",
      faqs: [
        { question: "Manyas’ta köy adresi için konum yeterli mi?", answer: "Konumun yanında dar geçitleri, varsa alternatif girişi ve yolun son bölümünü tarif etmeniz sevk planını kolaylaştırır." },
        { question: "Silo parçası için hangi ölçüleri iletmeliyim?", answer: "Parçanın boyutlarını, ağırlığını ve yerleştirileceği yüksekliği paylaşın. Vinç ile silo arasındaki alanı gösteren bir fotoğraf da ekleyebilirsiniz." },
        { question: "Depomun içine forklift girebilir mi?", answer: "Kapının net genişliği ve yüksekliğiyle içerideki dönüş alanını iletin. Palet ölçüleriyle birlikte girişin uygunluğunu değerlendirelim." },
      ],
      whatsappMessage: "Merhaba, Manyas'ta vinç kiralamak için fiyat alabilir miyim?",
      meta: {
        title: "Manyas Vinç Kiralama | DAĞCI VİNÇ",
        description: "Manyas'ta vinç kiralama için işin yapılacağı konumu ve tarihi paylaşarak fiyat alın.",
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
      // TODO: Biga güzergâhında sevk süresini ve koşullarını teyit et.
      distanceNote: "Biga’daki montaj ekibinin sahaya giriş saati belliyse teklif aşamasında bildirin. Nakliye ve vinç için uygun saatleri ayrı ayrı teyit edelim.",
      faqs: [
        { question: "Biga’daki çelik montajı için proje çizimi gönderebilir miyim?", answer: "Evet. Parçanın konumunu, ölçülerini ve montaj kotunu gösteren ilgili kesiti, parça ağırlığıyla birlikte iletebilirsiniz." },
        { question: "8, 10 veya 35 tonluk vinçlerden hangisini istemeliyim?", answer: "Talebinizde yük ağırlığını, kaldırma mesafesini ve çalışma yüksekliğini belirtin. Uygun tonajı saha bilgilerini inceledikten sonra görüşelim." },
        { question: "Nakliye ve şantiyede indirme için tek teklif isteyebilir miyim?", answer: "İki işi aynı mesajda belirtebilirsiniz. Yükleme adresini, Biga’daki teslim noktasını ve istenen indirme sırasını ekleyin." },
      ],
      whatsappMessage: "Merhaba, Biga'da vinç kiralamak istiyorum. Fiyat bilgisi paylaşabilir misiniz?",
      meta: {
        title: "Biga Vinç Kiralama | DAĞCI VİNÇ",
        description: "Biga'da planladığınız iş için vinç kiralama seçeneklerini ve uygun tarihleri DAĞCI VİNÇ ile görüşün.",
      },
    },
    {
      slug: "bandirma-vinc-kiralama",
      name: "Bandırma",
      seoTitle: "Bandırma Forklift ve Vinç Kiralama | DAĞCI VİNÇ",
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
      // TODO: Bandırma sevk planını ve gerçek süreyi teyit et.
      distanceNote: "Depoda randevulu mal kabulü varsa saat aralığını ve kullanılacak kapıyı belirtin. Sevki aracın geliş programına göre planlayalım.",
      faqs: [
        { question: "Bandırma’da palet boşaltma için toplam yükü yazmam yeterli mi?", answer: "Palet sayısını, tek paletin en yüksek ağırlığını ve ölçülerini de paylaşın. Yüklerin aynı noktaya mı yoksa farklı bölümlere mi gideceğini belirtin." },
        { question: "Fabrikada makine yer değişikliği için ne paylaşmalıyım?", answer: "Makinenin ölçülerini, geçiş kapılarını ve yeni yerini gösteren fotoğrafları iletin. Üretime ara verilebilecek zaman dilimini birlikte değerlendirelim." },
        { question: "Konteyner indirme talebinde hangi saha bilgileri gerekir?", answer: "Konteynerin ölçülerini, dolu veya boş olduğunu ve toplam ağırlığını bildirin. Teslim aracının duracağı yerle bırakma noktasını fotoğrafta işaretleyebilirsiniz." },
      ],
      whatsappMessage: "Merhaba, Bandırma'daki işim için vinç kiralama teklifi alabilir miyim?",
      meta: {
        title: "Bandırma Vinç Kiralama | DAĞCI VİNÇ",
        description: "Bandırma'daki vinç kiralama ihtiyacınız için telefon veya WhatsApp üzerinden teklif isteyin.",
      },
    },
  ],
  gallery: [], // TODO: Müşteriden gelen WebP fotoğrafları ve açıklamalarını ekle.
  faqs: [
    {
      question: "Hangi ilçelerde hizmet veriyorsunuz?",
      answer: "Gönen, Manyas, Biga ve Bandırma'da vinç ve forklift kiralama hizmeti veriyoruz.",
    },
    {
      question: "Fiyat almak için hangi bilgileri paylaşmalıyım?",
      answer: "İşin yapılacağı konumu, tarihi, taşınacak yükü ve varsa tahmini ağırlığını paylaşabilirsiniz.",
    },
    {
      question: "İşim için vinç mi, forklift mi kiralamalıyım?",
      answer: "Yükün boyutlarını ve çalışma alanını tarif ederek uygun araç hakkında bilgi alabilirsiniz.",
      // TODO: Doğrulanan araç türlerini ve kapasite bilgilerini ekle.
    },
    {
      question: "Gece çalışması için nasıl planlama yapabilirim?",
      answer: "İstediğiniz tarih ve saat için uygunluğu ve ücret koşullarını telefonla sorabilirsiniz.",
      // TODO: Gece çalışma koşullarını teyit ettikten sonra güncelle.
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
