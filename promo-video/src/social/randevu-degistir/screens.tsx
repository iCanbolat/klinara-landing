import type { CSSProperties, ReactNode } from "react";
import { CalendarClock, CheckCheck, ChevronLeft, ExternalLink, Lock, Reply } from "lucide-react";
import { Img, staticFile } from "remotion";

import { clinic, patient } from "../../data";
import { color, sans } from "../../theme";

/**
 * "Randevuyu değiştir" carousel'inin telefon ekranları. Metinler ürünün
 * gerçek WhatsApp şablonları (`whatsapp-standard-templates.ts`:
 * olusturuldu_v5, saat_degisti_v2) ve web-booking self-servis sayfasının
 * (`selfservice/appointment-view.tsx`) Türkçe sözlüğünden. Hizmet online
 * randevuya açık bir hizmet: kapalı hizmette sayfa "Saati değiştir"i göstermez.
 */
export const appt = {
  service: "Diş Taşı Temizliği",
  minutes: 45,
  address: "Teşvikiye Cd. No: 18, Şişli",
  phone: "0212 555 12 34",
  old: { numeric: "05.11.2026 15:00", long: "05 Kasım 2026 Perşembe 15:00", short: "Per 5 Kas · 15:00" },
  next: { numeric: "06.11.2026 17:30", long: "06 Kasım 2026 Cuma 17:30", short: "Cum 6 Kas · 17:30" },
} as const;

/** Oluşturma mesajı (`klinara_randevu_olusturuldu_v5`), değişkenler dolu. */
export function CreatedMessage() {
  return (
    <>
      Merhaba {patient.firstName}, {appt.old.numeric} tarihindeki {appt.service} randevunuz oluşturuldu. Sizi{" "}
      {clinic.branch} şubemizde bekliyoruz.
      <br />
      <br />
      Adres: {appt.address}
      <br />
      <br />
      Randevunuzu değiştirmeniz gerekirse aşağıdaki butonu kullanabilirsiniz.
    </>
  );
}

/** Saat değişti mesajı (`klinara_randevu_saat_degisti_v2`), değişkenler dolu. */
export function RescheduledMessage() {
  return (
    <>
      Merhaba {patient.firstName}, {appt.service} randevunuzun saati değiştirildi. Yeni randevu zamanınız {appt.next.numeric}.
      Sizi {clinic.branch} şubemizde bekliyoruz.
      <br />
      <br />
      Adres: {appt.address}
      <br />
      <br />
      Yeni saate katılımınızı aşağıdaki butonlarla bildirebilirsiniz.
    </>
  );
}

/** WhatsApp sohbetinin üst çubuğu; ekranın tepesinden başlar (durum çubuğu üstüne biner). */
export function ChatHeader() {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 140,
        backgroundColor: color.surface,
        borderBottom: `1.5px solid ${color.line}`,
      }}
    >
      <div style={{ position: "absolute", top: 72, left: 12, right: 16, display: "flex", alignItems: "center", gap: 10 }}>
        <ChevronLeft size={32} strokeWidth={2.2} color={color.sageDeep} />
        <span
          style={{
            width: 48,
            height: 48,
            borderRadius: 99,
            backgroundColor: color.raised,
            border: `1.5px solid ${color.line}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Img src={staticFile("brand/mark-light.png")} style={{ width: 30, height: 30 }} />
        </span>
        <span>
          <span style={{ display: "block", fontSize: 20, fontWeight: 700 }}>{clinic.name}</span>
          <span style={{ display: "block", fontSize: 14, color: color.muted }}>İşletme hesabı</span>
        </span>
      </div>
    </div>
  );
}

export function DayPill({ top, children }: { top: number; children: ReactNode }) {
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: "50%",
        translate: "-50% 0px",
        padding: "5px 14px",
        borderRadius: 10,
        backgroundColor: "rgba(255,255,255,0.8)",
        fontSize: 14,
        color: color.muted,
      }}
    >
      {children}
    </div>
  );
}

export type ChatButton = { label: string; kind: "link" | "reply" };

export const CREATED_BUTTONS: ChatButton[] = [
  { label: "Randevuyu değiştir", kind: "link" },
  { label: "Haritada aç", kind: "link" },
];

export const RESCHEDULED_BUTTONS: ChatButton[] = [
  { label: "Onaylıyorum", kind: "reply" },
  { label: "İptal etmek istiyorum", kind: "reply" },
  { label: "Haritada aç", kind: "link" },
];

/** Gelen işletme mesajı ve altındaki şablon düğmeleri; `top` ekran koordinatı. */
export function Message({
  top,
  time,
  buttons,
  highlight,
  pressed = false,
  children,
}: {
  top: number;
  time: string;
  buttons: ChatButton[];
  /** Vurgulanan düğmenin sırası. */
  highlight?: number;
  pressed?: boolean;
  children: ReactNode;
}) {
  return (
    <div style={{ position: "absolute", top, left: 14, right: 44, display: "flex", flexDirection: "column", gap: 6 }}>
      <div
        style={{
          padding: "12px 16px 8px",
          borderRadius: 20,
          borderTopLeftRadius: 6,
          backgroundColor: color.raised,
          boxShadow: "0 1px 1px rgba(0,0,0,0.06)",
          fontSize: 18,
          lineHeight: 1.42,
        }}
      >
        {children}
        <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 4, fontSize: 13, color: color.muted }}>
          {time}
        </div>
      </div>
      {buttons.map(({ label, kind }, i) => {
        const on = highlight === i;
        const Icon = kind === "link" ? ExternalLink : Reply;
        return (
          <div
            key={label}
            style={{
              height: 50,
              borderRadius: 14,
              backgroundColor: on ? color.sageSoft : color.raised,
              border: on ? `2px solid ${color.sageDeep}` : "2px solid transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 9,
              fontSize: 18,
              fontWeight: 600,
              color: color.sageDeep,
              scale: on && pressed ? "0.97" : "1",
            }}
          >
            <Icon size={19} strokeWidth={2.2} />
            {label}
          </div>
        );
      })}
    </div>
  );
}

/** Giden mesaj (hastanın yazdığı / düğme yanıtı). */
export function OutMessage({ top, time, children }: { top: number; time: string; children: ReactNode }) {
  return (
    <div
      style={{
        position: "absolute",
        top,
        right: 14,
        maxWidth: 300,
        padding: "10px 16px 6px",
        borderRadius: 20,
        borderTopRightRadius: 6,
        backgroundColor: "#DCE8D3",
        fontSize: 18,
        lineHeight: 1.4,
      }}
    >
      {children}
      <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 4, fontSize: 13, color: color.muted }}>
        {time}
        <CheckCheck size={16} color={color.sageDeep} strokeWidth={2.4} />
      </div>
    </div>
  );
}

/* ---------------- Hastanın randevu sayfası (self-servis) ---------------- */

/** Sayfanın sabit dikey ölçüleri: dokunuş koordinatları buradan hesaplanır. */
export const PAGE = {
  side: 20,
  rowsTop: 214,
  row: 40,
  actionsTop: 440,
  actionGap: 10,
  pickerTop: 560,
  daysTop: 620,
  dayH: 72,
  slotsTop: 716,
  slotH: 44,
  slotGap: 8,
} as const;

/** Eylem düğmeleri: genişlikler sabit, ikinci satıra iptal düşer (dar ekrandaki gibi). */
export const ACTIONS = [
  { key: "ics", label: "Takvime ekle", w: 156, row: 0, x: 0 },
  { key: "reschedule", label: "Saati değiştir", w: 166, row: 0, x: 166 },
  { key: "cancel", label: "Randevuyu iptal et", w: 190, row: 1, x: 0 },
] as const;

export const DAYS = [
  { label: "BUGÜN", day: 3, count: 0 },
  { label: "ÇAR", day: 4, count: 2 },
  { label: "PER", day: 5, count: 5 },
  { label: "CUM", day: 6, count: 6 },
  { label: "CMT", day: 7, count: 3 },
  { label: "PAZ", day: 8, count: 0 },
  { label: "PZT", day: 9, count: 7 },
] as const;

export const SLOTS: Record<5 | 6, { label: string; times: string[] }[]> = {
  5: [
    { label: "ÖĞLEDEN SONRA", times: ["13:15", "14:30", "16:00"] },
    { label: "AKŞAM", times: ["17:00", "18:15"] },
  ],
  6: [
    { label: "ÖĞLEDEN SONRA", times: ["14:30", "15:15", "16:00"] },
    { label: "AKŞAM", times: ["17:30", "18:00", "18:15"] },
  ],
};

function Row({ label, value, flash = 0 }: { label: string; value: ReactNode; flash?: number }) {
  return (
    <div
      style={{
        height: PAGE.row,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        margin: "0 -8px",
        padding: "0 8px",
        borderRadius: 8,
        borderBottom: `1px solid rgba(0,0,0,0.08)`,
        backgroundColor: `rgba(234,240,231,${flash})`,
        fontSize: 15,
      }}
    >
      <span style={{ color: color.muted, whiteSpace: "nowrap" }}>{label}</span>
      <span style={{ textAlign: "right", whiteSpace: "nowrap", fontWeight: flash > 0 ? 700 : 400 }}>{value}</span>
    </div>
  );
}

function OutlineButton({ children, style, ghost = false }: { children: ReactNode; style?: CSSProperties; ghost?: boolean }) {
  return (
    <span
      style={{
        position: "absolute",
        height: 44,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 10,
        border: ghost ? "1.5px solid transparent" : `1.5px solid ${color.line}`,
        backgroundColor: ghost ? "transparent" : color.raised,
        fontSize: 16,
        fontWeight: 600,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </span>
  );
}

/**
 * Self-servis sayfası. `closed`: iptal süresi geçti — yalnız "Takvime ekle"
 * ve kliniğin telefonu. `picker`: "Yeni saat seçin" bölümü açık.
 */
export function SelfServicePage({
  when,
  flash = 0,
  closed = false,
  picker,
  pressed,
}: {
  when: string;
  flash?: number;
  closed?: boolean;
  picker?: { day: 5 | 6; selected?: string; opacity: number };
  pressed?: "reschedule" | "cancel";
}) {
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: sans, color: color.ink, backgroundColor: "#fff" }}>
      <div
        style={{
          position: "absolute",
          top: 58,
          left: 16,
          right: 16,
          height: 36,
          borderRadius: 10,
          backgroundColor: color.fill,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          fontSize: 15,
          color: color.muted,
        }}
      >
        <Lock size={13} strokeWidth={2.4} />
        klinara.app/r/…
      </div>
      <div
        style={{
          position: "absolute",
          top: 106,
          left: 0,
          right: 0,
          height: 50,
          padding: `0 ${PAGE.side}px`,
          display: "flex",
          alignItems: "center",
          borderBottom: `1px solid ${color.line}`,
          fontSize: 17,
          fontWeight: 700,
        }}
      >
        {clinic.name}
      </div>

      <div style={{ position: "absolute", top: 170, left: PAGE.side, fontSize: 25, fontWeight: 700 }}>Randevunuz</div>
      <div style={{ position: "absolute", top: PAGE.rowsTop, left: PAGE.side, right: PAGE.side }}>
        <Row label="Durum" value="Planlandı" />
        <Row label="Tarih ve saat" value={when} flash={flash} />
        <Row label="Hizmet" value={appt.service} />
        <Row label="Şube" value={clinic.branch} />
        <Row label="Telefon" value={<span style={{ textDecoration: "underline" }}>{appt.phone}</span>} />
      </div>

      <div style={{ position: "absolute", top: PAGE.actionsTop, left: PAGE.side, right: PAGE.side, height: 110 }}>
        {ACTIONS.filter((a) => !closed || a.key === "ics").map((a) => (
          <OutlineButton
            key={a.key}
            ghost={a.key === "cancel"}
            style={{
              left: a.x,
              top: a.row * (44 + PAGE.actionGap),
              width: a.w,
              scale: pressed === a.key ? "0.96" : "1",
              backgroundColor:
                pressed === a.key || (a.key === "reschedule" && picker !== undefined) ? color.sageSoft : a.key === "cancel" ? "transparent" : color.raised,
              borderColor: pressed === a.key || (a.key === "reschedule" && picker !== undefined) ? color.sageDeep : undefined,
            }}
          >
            {a.label}
          </OutlineButton>
        ))}
        {closed ? (
          <div style={{ position: "absolute", top: 60, left: 0, right: 0, fontSize: 15, lineHeight: 1.45, color: color.ink }}>
            <span style={{ opacity: 0.75 }}>İptal süresi geçti. Lütfen kliniği arayın. </span>
            <span style={{ fontWeight: 700, textDecoration: "underline" }}>{appt.phone}</span>
          </div>
        ) : null}
      </div>

      {picker !== undefined ? <Picker {...picker} /> : null}
    </div>
  );
}

function Picker({ day, selected, opacity }: { day: 5 | 6; selected?: string; opacity: number }) {
  return (
    <div style={{ position: "absolute", top: PAGE.pickerTop, left: PAGE.side, right: PAGE.side, opacity, translate: `0px ${(1 - opacity) * 14}px` }}>
      <div style={{ borderTop: `1px solid rgba(0,0,0,0.1)`, paddingTop: 18, fontSize: 19, fontWeight: 700 }}>Yeni saat seçin</div>
      <div style={{ position: "absolute", top: PAGE.daysTop - PAGE.pickerTop, left: 0, right: 0, display: "flex", gap: 6 }}>
        {DAYS.map((d) => {
          const on = d.day === day;
          return (
            <div
              key={d.day}
              style={{
                flex: 1,
                height: PAGE.dayH,
                borderRadius: 10,
                border: `1.5px solid ${on ? color.sageDeep : color.line}`,
                backgroundColor: on ? color.sageDeep : color.raised,
                color: on ? "#fff" : color.ink,
                opacity: d.count === 0 ? 0.35 : 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 3,
              }}
            >
              <span style={{ fontSize: 10, opacity: 0.75 }}>{d.label}</span>
              <span style={{ fontSize: 17, fontWeight: 700, lineHeight: 1 }}>{d.day}</span>
              <span
                style={{
                  width: 14,
                  height: 4,
                  borderRadius: 99,
                  backgroundColor: d.count === 0 ? "transparent" : on ? "rgba(255,255,255,0.7)" : color.sageDeep,
                }}
              />
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: PAGE.slotsTop - PAGE.pickerTop, left: 0, right: 0 }}>
        {SLOTS[day].map((group) => (
          <div key={group.label} style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: color.muted, marginBottom: 8 }}>{group.label}</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: PAGE.slotGap }}>
              {group.times.map((time) => {
                const on = time === selected;
                return (
                  <span
                    key={time}
                    style={{
                      height: PAGE.slotH,
                      borderRadius: 10,
                      border: `1.5px solid ${on ? color.sageDeep : color.line}`,
                      backgroundColor: on ? color.sageDeep : color.raised,
                      color: on ? "#fff" : color.ink,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 16,
                      fontWeight: 600,
                    }}
                  >
                    {time}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Panelin zil bildirimi (`notification-toast.tsx`): başlık + "Müşteri · zaman · şube". */
export function StaffToast({ title, body, style }: { title: string; body: string; style?: CSSProperties }) {
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        alignItems: "flex-start",
        gap: 14,
        padding: "16px 18px",
        borderRadius: 18,
        border: "1.5px solid #CCD9E6",
        backgroundColor: "#F3F7FB",
        boxShadow: "0 18px 40px -18px rgba(46,53,50,0.35)",
        fontFamily: sans,
        ...style,
      }}
    >
      <span
        style={{
          width: 44,
          height: 44,
          flexShrink: 0,
          borderRadius: 12,
          backgroundColor: "#DCE7F2",
          color: "#3A6B98",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CalendarClock size={24} strokeWidth={2.2} />
      </span>
      <span style={{ minWidth: 0 }}>
        <span style={{ display: "block", fontSize: 21, fontWeight: 700, color: color.ink }}>{title}</span>
        <span style={{ display: "block", marginTop: 4, fontSize: 17, color: color.muted, whiteSpace: "nowrap" }}>{body}</span>
      </span>
    </div>
  );
}
