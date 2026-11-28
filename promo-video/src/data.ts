/**
 * Senaryonun kurgusal verisi tek yerde. İsimler uygulamanın demo/mock
 * verisinden; metinler ürünün gerçek Türkçe ekran ve şablon metinleri.
 * Para yok (tutar/ciro gösterilmez), durum akışı Planlandı → Geldi → Tamamlandı.
 */
export const clinic = {
  name: "Nişantaşı Güzellik Merkezi",
  branch: "Nişantaşı",
  /** Online randevu sayfasının bağlı alan adı; landing görselleriyle aynı temsilî ad. */
  domain: "randevu.kliniginiz.com",
} as const;

export const site = { domain: "klinara.app" } as const;

export const patient = {
  name: "Şule Aydın",
  firstName: "Şule",
  phone: "+90 532 418 •• ••",
} as const;

/** Senaryonun uzmanı (adı tarihsel: sosyal setler de `doctor` olarak kullanır). */
export const doctor = {
  name: "Elif Yalçın",
  firstName: "Elif",
  title: "Uzman Estetisyen",
  initials: "EY",
} as const;

/** Takvimde ve uzman seçiminde görünen diğer uzmanlar. */
export const otherStaff = [
  { name: "Seda Koç", title: "Cilt Bakım Uzmanı", initials: "SK" },
  { name: "Derya Arslan", title: "Lazer Uzmanı", initials: "DA" },
] as const;

export const booking = {
  service: "Lazer Epilasyon",
  duration: "45 dk",
  dayLabel: "Çar",
  day: "28",
  dateLong: "28 Ekim Çarşamba",
  time: "14:00",
} as const;

/** Online randevu sayfasındaki hizmetler, kategorilere göre (web-booking'deki gibi). */
export const serviceCategories = [
  {
    name: "CİLT BAKIMI",
    services: [
      { name: "Hydrafacial", duration: "60 dk" },
      { name: "Cilt Bakımı", duration: "60 dk" },
    ],
  },
  { name: "LAZER & EPİLASYON", services: [{ name: "Lazer Epilasyon", duration: "45 dk" }] },
  { name: "KAŞ & KİRPİK", services: [{ name: "Kaş Laminasyonu", duration: "45 dk" }] },
] as const;

/** AI asistan sahnesi: mesai dışı gelen soru, iki saat önerisi, seçilen saat. */
export const aiChat = {
  lead: "Ece Kaya",
  question: "Lazer epilasyon kaç seans sürüyor, bu hafta yer var mı?",
  askedAt: "23:14",
  answer:
    "Merhaba! Lazer epilasyon genellikle 6–8 seans sürer, seanslar 4–6 hafta arayla yapılır. Bu hafta için uygun saatlerimiz:",
  slots: ["Per 29 Ekim 11:00", "Cum 30 Ekim 16:30"],
  picked: 1,
} as const;

export const consentTitle = "Lazer Epilasyon Bilgilendirme ve Onam Formu";

export const consentText = [
  "LAZER EPİLASYON BİLGİLENDİRME VE ONAM FORMU",
  "",
  "1. İşlemin tanımı",
  "Lazer epilasyon, kıl köklerinin lazer ışığıyla ısıtılarak kalıcı olarak zayıflatılması işlemidir. Sonuç için genellikle birkaç seans gerekir.",
  "",
  "2. Beklenen faydalar",
  "Uygulanan bölgede kıl yoğunluğunun belirgin şekilde azalması ve ciltte pürüzsüz bir görünüm.",
  "",
  "3. Olası riskler",
  "Geçici kızarıklık, hassasiyet ya da hafif şişlik; nadiren lekelenme veya yanık.",
  "",
  "4. Uygulama öncesi ve sonrası",
  "Seanstan önce güneşlenmemek, sonrasında güneş koruyucu kullanmak gerekir.",
  "",
  "5. Danışan beyanı",
  "Uzmanım tarafından işlem, riskleri ve dikkat edilmesi gerekenler hakkında bilgilendirildim; sorularım yanıtlandı.",
] as const;
