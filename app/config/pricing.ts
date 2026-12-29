/**
 * Fiyatlandırma: özellik modülü yok, her planda tüm özellikler var. Planlar
 * yalnız kapasitede (şube, uzman/uygulayıcı ve asistan cevabı) ayrışır;
 * kapasite ek kalemlerle büyür (`addonPrices`). Rakamlar KDV hariç.
 *
 * ⚠️ `klinara/packages/shared/src/plans.ts` (`PLANS`, `ADDON_PRICES`) ile
 * SENKRON. Çok Şubeli = Merkez + şube/uzman başına ek kalem; kartta sayı yok.
 */
export type Plan = {
  id: string;
  name: string;
  /** Teklif planında `null`. */
  monthly: number | null;
  /** Teklif planında `null` (ihtiyaca göre). */
  branches: number | null;
  practitioners: number | null;
  /** Aylık asistan cevabı, WhatsApp ve Instagram ortak; Çok Şubeli'de `null` (şube başına). */
  assistantReplies: number | null;
  summary: string;
  custom?: boolean;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: "baslangic",
    name: "Başlangıç",
    monthly: 3200,
    branches: 1,
    practitioners: 3,
    assistantReplies: 900,
    summary: "Tek uzmanla çalışan stüdyolar ve küçük güzellik salonları için.",
  },
  {
    id: "klinik",
    name: "Merkez",
    monthly: 7500,
    branches: 1,
    practitioners: 8,
    assistantReplies: 3000,
    summary: "Resepsiyonu ve birden çok uzmanı olan estetik ve güzellik merkezleri için.",
    featured: true,
  },
  {
    id: "cok-subeli",
    name: "Çok Şubeli",
    monthly: null,
    branches: null,
    practitioners: null,
    assistantReplies: null,
    summary: "Birden fazla şubesi olan zincirler için; Merkez planına şube ve uzman başına ek.",
    custom: true,
  },
];

/** Ek kalemler (₺/ay, KDV hariç) — Çok Şubeli bunlarla hesaplanır. */
export const addonPrices = {
  branch: 2200,
  practitioner: 400,
  assistantReplyPack: { size: 500, price: 700 },
} as const;

/** Kurucu müşteri: 2 ay ücretsiz + plan bedelinde ömür boyu %20. */
export const founderOffer = { freeMonths: 2, discountRate: 0.2 } as const;

/** Yıllık ödemede 12 ay yerine 10 ay ödenir. */
export const PAID_MONTHS_PER_YEAR = 10;

export const yearlyTotal = (plan: Plan) =>
  plan.monthly === null ? null : plan.monthly * PAID_MONTHS_PER_YEAR;
export const yearlyMonthlyEquivalent = (plan: Plan) => {
  const total = yearlyTotal(plan);
  return total === null ? null : Math.round(total / 12);
};

const tl = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });
export const formatTL = (value: number) => `₺${tl.format(value)}`;

/** Her planda olan özellikler; kartlarda tekrar edilmez, altta bir kez listelenir. */
export const includedFeatures: { group: string; items: string[] }[] = [
  {
    group: "Randevu",
    items: [
      "Takvim, çakışma kontrolü ve durum takibi",
      "Kendi alan adınızla online randevu sayfası",
      "Randevu sayfası Türkçe, İngilizce, Almanca ve Rusça",
      "Çalışma saatleri, izinler ve resmi tatiller",
    ],
  },
  {
    group: "İletişim",
    items: [
      "WhatsApp onay ve hatırlatma mesajları",
      "WhatsApp ve Instagram DM gelen kutusu",
      "WhatsApp ve Instagram AI asistanı: soru yanıtlama ve randevu",
      "Gönderim, ulaşma ve okunma kaydı",
    ],
  },
  {
    group: "Merkez",
    items: [
      "KVKK aydınlatma metni ve işlem onamı, tablet imza",
      "Danışan kartı, notlar, fotoğraf ve belgeler",
      "Seans paketi ve kalan hak takibi",
    ],
  },
  {
    group: "Yönetim",
    items: [
      "Doluluk, personel performansı ve gelmeme raporları",
      "Sahip, şube yöneticisi, resepsiyon ve uygulayıcı rolleri",
      "iOS ve Android personel uygulaması",
    ],
  },
];
