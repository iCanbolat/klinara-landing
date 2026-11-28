import type { CSSProperties } from "react";
import { loadFont as loadManrope } from "@remotion/google-fonts/Manrope";
import { loadFont as loadSourceSerif } from "@remotion/google-fonts/SourceSerif4";

/**
 * Çok dilli randevu sayfası carousel'inin ortak verisi. Arayüz metinleri
 * web-booking `i18n/messages/{tr,en,de,ru}.ts` sözlüklerinden birebir;
 * hizmet adlarının karşılıkları kliniğin Çeviriler ekranında gireceği türden
 * örnekler. Kanal tedavisi listede yok: demo klinikte online randevuya kapalı.
 */

// Rusça satırlar için Kiril alt kümesi; tema yalnız latin + latin-ext yüklüyor.
loadManrope("normal", { weights: ["400", "500", "600", "700"], subsets: ["cyrillic"] });
loadSourceSerif("normal", { weights: ["400", "600"], subsets: ["cyrillic"] });

export type Locale = "tr" | "en" | "de" | "ru";

export const LOCALES: Locale[] = ["tr", "en", "de", "ru"];

type Ui = {
  /** `LOCALE_NATIVE_NAMES` */
  native: string;
  /** Türkçe öneksiz, diğer diller kendi yolunda. */
  path: string;
  book: string;
  backToSite: string;
  stepService: string;
  counter: string;
  serviceTitle: string;
  serviceSubtitle: string;
  summaryTitle: string;
  summaryEmpty: string;
  branch: string;
  service: string;
  datetime: string;
  minutes: string;
  categories: { name: string; services: { name: string; minutes: number }[] }[];
};

export const UI: Record<Locale, Ui> = {
  tr: {
    native: "Türkçe",
    path: "",
    book: "Randevu al",
    backToSite: "Ana sayfaya dön",
    stepService: "Hizmet",
    counter: "Adım 2 / 7",
    serviceTitle: "Hizmet seçin",
    serviceSubtitle: "Randevu almak istediğiniz hizmeti seçin. Emin değilseniz muayene ile başlayın.",
    summaryTitle: "Randevu özeti",
    summaryEmpty: "Seçilmedi",
    branch: "ŞUBE",
    service: "HİZMET",
    datetime: "TARİH VE SAAT",
    minutes: "dk",
    categories: [
      {
        name: "GENEL DİŞ HEKİMLİĞİ",
        services: [
          { name: "Muayene ve Kontrol", minutes: 30 },
          { name: "Diş Taşı Temizliği", minutes: 45 },
          { name: "Kompozit Dolgu", minutes: 30 },
        ],
      },
      { name: "ESTETİK DİŞ HEKİMLİĞİ", services: [{ name: "Diş Beyazlatma", minutes: 60 }] },
    ],
  },
  en: {
    native: "English",
    path: "/en",
    book: "Book now",
    backToSite: "Back to home page",
    stepService: "Service",
    counter: "Step 2 of 7",
    serviceTitle: "Choose a service",
    serviceSubtitle: "Choose the service you would like to book. If you are not sure, start with an examination.",
    summaryTitle: "Appointment summary",
    summaryEmpty: "Not selected",
    branch: "LOCATION",
    service: "SERVICE",
    datetime: "DATE & TIME",
    minutes: "min",
    categories: [
      {
        name: "GENERAL DENTISTRY",
        services: [
          { name: "Examination & Check-up", minutes: 30 },
          { name: "Teeth Cleaning", minutes: 45 },
          { name: "Composite Filling", minutes: 30 },
        ],
      },
      { name: "COSMETIC DENTISTRY", services: [{ name: "Teeth Whitening", minutes: 60 }] },
    ],
  },
  de: {
    native: "Deutsch",
    path: "/de",
    book: "Termin buchen",
    backToSite: "Zur Startseite",
    stepService: "Leistung",
    counter: "Schritt 2 von 7",
    serviceTitle: "Leistung wählen",
    serviceSubtitle: "Wählen Sie die gewünschte Leistung. Wenn Sie unsicher sind, beginnen Sie mit einer Untersuchung.",
    summaryTitle: "Terminübersicht",
    summaryEmpty: "Nicht ausgewählt",
    branch: "STANDORT",
    service: "LEISTUNG",
    datetime: "DATUM & UHRZEIT",
    minutes: "Min.",
    categories: [
      {
        name: "ALLGEMEINE ZAHNHEILKUNDE",
        services: [
          { name: "Untersuchung & Kontrolle", minutes: 30 },
          { name: "Professionelle Zahnreinigung", minutes: 45 },
          { name: "Kompositfüllung", minutes: 30 },
        ],
      },
      { name: "ÄSTHETISCHE ZAHNHEILKUNDE", services: [{ name: "Zahnaufhellung", minutes: 60 }] },
    ],
  },
  ru: {
    native: "Русский",
    path: "/ru",
    book: "Записаться",
    backToSite: "На главную",
    stepService: "Услуга",
    counter: "Шаг 2 из 7",
    serviceTitle: "Выберите услугу",
    serviceSubtitle: "Выберите услугу для записи. Если не уверены, начните с осмотра.",
    summaryTitle: "Сводка записи",
    summaryEmpty: "Не выбрано",
    branch: "ФИЛИАЛ",
    service: "УСЛУГА",
    datetime: "ДАТА И ВРЕМЯ",
    minutes: "мин",
    categories: [
      {
        name: "ОБЩАЯ СТОМАТОЛОГИЯ",
        services: [
          { name: "Осмотр и консультация", minutes: 30 },
          { name: "Профессиональная чистка", minutes: 45 },
          { name: "Композитная пломба", minutes: 30 },
        ],
      },
      { name: "ЭСТЕТИЧЕСКАЯ СТОМАТОЛОГИЯ", services: [{ name: "Отбеливание зубов", minutes: 60 }] },
    ],
  },
};

/** Web-booking `locale-flag.tsx` çizimleri (3:2). */
export function Flag({ locale, width = 30, style }: { locale: Locale; width?: number; style?: CSSProperties }) {
  return (
    <svg
      width={width}
      height={(width * 2) / 3}
      viewBox="0 0 30 20"
      preserveAspectRatio="xMidYMid slice"
      style={{ flexShrink: 0, borderRadius: width * 0.1, boxShadow: "0 0 0 1px rgba(0,0,0,0.08)", ...style }}
    >
      {locale === "tr" ? (
        <>
          <rect width="30" height="20" fill="#E30A17" />
          <circle cx="11" cy="10" r="5" fill="#fff" />
          <circle cx="12.25" cy="10" r="4" fill="#E30A17" />
          <polygon fill="#fff" points="16.5,10 19.9,8.9 17.8,11.8 17.8,8.2 19.9,11.1" />
        </>
      ) : locale === "en" ? (
        <>
          <rect width="30" height="20" fill="#012169" />
          <path d="M0,0 30,20 M30,0 0,20" stroke="#fff" strokeWidth="4" />
          <path d="M0,0 30,20 M30,0 0,20" stroke="#C8102E" strokeWidth="1.6" />
          <path d="M15,0 V20 M0,10 H30" stroke="#fff" strokeWidth="6" />
          <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3.4" />
        </>
      ) : locale === "de" ? (
        <>
          <rect width="30" height="20" fill="#FFCE00" />
          <rect width="30" height="13.34" fill="#DD0000" />
          <rect width="30" height="6.67" fill="#000" />
        </>
      ) : (
        <>
          <rect width="30" height="20" fill="#D52B1E" />
          <rect width="30" height="13.34" fill="#0039A6" />
          <rect width="30" height="6.67" fill="#fff" />
        </>
      )}
    </svg>
  );
}
