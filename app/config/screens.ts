/**
 * iOS uygulamasından (simülatör, mock veri) alınmış gerçek ekran görüntüleri.
 * Dosyalar `public/screens/{light,dark}/<ad>-{400,800}.webp`; üretim: `pnpm screens`.
 * Ekranlardaki kişi ve rakamlar uygulamanın örnek verisidir.
 */
export const screens = {
  dashboard: "Klinara iOS uygulamasında güzellik merkezinin günlük randevuları, doluluk ve personel işlem sayısını gösteren genel bakış ekranı",
  "calendar-agenda": "Takvimde lazer epilasyon ve kirpik lifting randevuları, uzman filtreleri ve randevu durumları",
  "calendar-day": "Takvimin gün ızgarası görünümü, uzmanlara göre randevu blokları",
  appointment: "Randevu detayı: saat, hizmet ve planlandı, geldi, tamamlandı adımlarıyla durum takibi",
  "appointment-reminders": "Randevu detayında gönderilen WhatsApp hatırlatmaları ve randevu geçmişi",
  "booking-slots": "Yeni randevu ekranında seçilen hizmete ve uzmana göre boş saatler",
  /**
   * Canlı online randevu sayfası (apps/web-booking, demo kiracı), İngilizce, mobil.
   * `pnpm capture:booking` ile çekilir. Kiracı temalı; koyu sürümü yok, iki klasörde aynı görüntü.
   */
  "online-booking": "Online randevu sayfasının İngilizce sürümü telefonda: Demo Merkez'in kendi alan adında tarih ve boş saat seçimi",
  customers: "Güzellik merkezinin danışan listesi, etiketler ve arama",
  customer: "Danışan kartında randevu, işlem notu ve seans paketi zaman çizelgesi",
  package: "Kirpik lifting ve cilt bakımı seans paketi: kalan hak, geçerlilik ve kalem bazında kullanım",
  "whatsapp-thread": "WhatsApp konuşması: otomatik hatırlatma, danışanın saat değişikliği isteği ve personelin uygulamadan yazdığı yanıt",
  "whatsapp-ai": "WhatsApp AI asistanı: şube seçimi, gün başlıklı boş saat listesi, danışanın listeden seçtiği saat ve açılan randevu",
  "message-log": "Mesaj günlüğü: ulaşan, okunan ve gönderilemeyen bildirimler",
  "reminder-settings": "Şubeye özel hatırlatma saatleri ayarı",
  "report-occupancy": "Doluluk raporu, uzmanlara göre grafik",
} as const;

export type ScreenName = keyof typeof screens;

/** Ham görüntü 1206×2622 (iPhone 17 Pro). */
export const SCREEN_RATIO = 1206 / 2622;

export const screenSrc = (name: ScreenName, mode: "light" | "dark", width: 400 | 800) =>
  `/screens/${mode}/${name}-${width}.webp`;

/**
 * Masaüstü tarayıcı görüntüleri, canlı randevu sayfasından (`pnpm capture:booking`).
 * Dosyalar `public/screens/web/<ad>-{720,1440}.webp`; tema yok, tek görüntü.
 */
export const webScreens = {
  booking: "Online randevu sayfası masaüstünde: Türkçe tarih ve saat seçimi, açık dil menüsünde Türkçe, English ve Deutsch",
} as const;

export type WebScreenName = keyof typeof webScreens;

/** Ham görüntü 2200×1376 (1100×688 @2x). */
export const WEB_SIZE = { width: 2200, height: 1376 } as const;

export const webScreenSrc = (name: WebScreenName, width: 720 | 1440) => `/screens/web/${name}-${width}.webp`;
