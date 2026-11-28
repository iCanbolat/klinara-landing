import type { CSSProperties, ReactNode } from "react";
import { Building2, CalendarDays, ChevronLeft, ChevronRight, LayoutGrid, List, Search, X } from "lucide-react";

import { Badge } from "../../components/ui";
import { color, sans, serif } from "../../theme";

/**
 * "Tek takvim, tüm ekip" carousel'inin ekranları. Mobil takvim iOS
 * `CalendarHomeView` / `WeekAgendaView` düzeninin, web takvimi panelin gün
 * görünümünün yeniden çizimi. Mobil ekranlar iOS noktası (402 genişlik)
 * cinsinden çizilip `Scaled` ile çerçeveye sığdırılır.
 */

export type Status = "Planlandı" | "Geldi" | "Tamamlandı";

export type Entry = {
  start: string;
  end: string;
  name: string;
  service: string;
  status: Status;
  /** Müşteri WhatsApp'tan onayladı rozeti. */
  confirmed?: boolean;
  doctor: 0 | 1;
};

export const DOCTORS = ["Dr. Zeynep Aksoy", "Dr. Mehmet Demir"] as const;

/** 5 Kasım Perşembe; `doctor` 0 = Dr. Zeynep Aksoy. */
export const DAY: Entry[] = [
  { start: "09:30", end: "10:00", name: "Ayşe Yılmaz", service: "Muayene ve Kontrol", status: "Tamamlandı", doctor: 0 },
  { start: "11:00", end: "12:00", name: "Burak Demir", service: "Kanal Tedavisi", status: "Geldi", doctor: 0 },
  { start: "14:00", end: "14:45", name: "Selin Koç", service: "Diş Taşı Temizliği", status: "Planlandı", doctor: 0 },
  { start: "15:00", end: "16:00", name: "Şule Aydın", service: "Kanal Tedavisi", status: "Planlandı", doctor: 0 },
  { start: "16:30", end: "17:00", name: "Elif Kaya", service: "Kompozit Dolgu", status: "Planlandı", doctor: 0 },
  { start: "10:00", end: "10:30", name: "Can Öztürk", service: "Muayene ve Kontrol", status: "Tamamlandı", doctor: 1 },
  { start: "12:00", end: "13:00", name: "Mert Aksoy", service: "Diş Beyazlatma", status: "Geldi", doctor: 1 },
  { start: "14:30", end: "15:00", name: "Deniz Arslan", service: "Kompozit Dolgu", status: "Planlandı", doctor: 1 },
  { start: "16:00", end: "16:45", name: "Merve Çelik", service: "Diş Taşı Temizliği", status: "Planlandı", doctor: 1 },
];

export const zeynep = (entries: Entry[]) => entries.filter((e) => e.doctor === 0);

/** İçeriği `base` genişlikte çizip `width`e ölçekler. */
export function Scaled({ width, base = 402, height, children }: { width: number; base?: number; height: number; children: ReactNode }) {
  const k = width / base;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: base, height: height / k, scale: `${k}`, transformOrigin: "0 0" }}>
      {children}
    </div>
  );
}

export function statusTone(status: Status): "sage" | "solid" | "muted" {
  return status === "Planlandı" ? "sage" : status === "Geldi" ? "solid" : "muted";
}

/* ---------------- Mobil takvim (iOS noktası) ---------------- */

function Segmented({ active }: { active: "Ajanda" | "Gün" | "Hafta" }) {
  const items = [
    { label: "Ajanda", Icon: List },
    { label: "Gün", Icon: LayoutGrid },
    { label: "Hafta", Icon: CalendarDays },
  ] as const;
  return (
    <div style={{ position: "absolute", top: 120, left: 20, right: 20, height: 38, display: "flex", gap: 3, padding: 3, borderRadius: 14, backgroundColor: color.fill }}>
      {items.map(({ label, Icon }) => (
        <span
          key={label}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            borderRadius: 11,
            fontSize: 15,
            fontWeight: 600,
            backgroundColor: label === active ? color.raised : "transparent",
            color: label === active ? color.ink : color.muted,
          }}
        >
          <Icon size={14} strokeWidth={2.2} />
          {label}
        </span>
      ))}
    </div>
  );
}

function TitleBar() {
  return (
    <div style={{ position: "absolute", top: 64, left: 20, right: 16, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <span style={{ fontSize: 30, fontWeight: 600 }}>Takvim</span>
      <span
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "7px 14px",
          borderRadius: 99,
          backgroundColor: color.raised,
          boxShadow: "0 4px 14px -6px rgba(46,53,50,0.25)",
          fontSize: 15,
          color: color.sageDeep,
        }}
      >
        <Building2 size={16} strokeWidth={2} />
        Nişantaşı
      </span>
    </div>
  );
}

const STRIP = [
  { l: "S", d: 3 },
  { l: "Ç", d: 4 },
  { l: "P", d: 5 },
  { l: "C", d: 6 },
  { l: "C", d: 7 },
];

function DateStrip({ dim = false }: { dim?: boolean }) {
  return (
    <div style={{ position: "absolute", top: 172, left: 12, right: 12, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: dim ? 0.4 : 1 }}>
      <ChevronLeft size={22} strokeWidth={2.2} color={color.sageDeep} />
      {STRIP.map(({ l, d }) => {
        const on = d === 5;
        return (
          <span
            key={d}
            style={{
              width: 54,
              height: 56,
              borderRadius: 14,
              border: `1.5px solid ${on ? color.sageDeep : color.line}`,
              backgroundColor: on ? color.sageDeep : color.raised,
              color: on ? "#fff" : color.ink,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
            }}
          >
            <span style={{ fontSize: 12, opacity: 0.8 }}>{l}</span>
            <span style={{ fontSize: 20, fontWeight: 600, lineHeight: 1 }}>{d}</span>
          </span>
        );
      })}
      <ChevronRight size={22} strokeWidth={2.2} color={color.sageDeep} />
    </div>
  );
}

/** Ajanda satırı; `glow` 0–1 yeni/değişen satırın vurgusu. */
export function AgendaRow({ entry, glow = 0, last = false, height = 92 }: { entry: Entry; glow?: number; last?: boolean; height?: number }) {
  return (
    <div
      style={{
        height,
        boxSizing: "border-box",
        display: "flex",
        gap: 12,
        padding: "14px 16px",
        borderBottom: last ? "none" : `1px solid ${color.line}`,
        backgroundColor: `rgba(234,240,231,${glow})`,
        boxShadow: glow > 0 ? `inset 4px 0 0 rgba(94,120,86,${glow})` : "none",
      }}
    >
      <span style={{ width: 52 }}>
        <span style={{ display: "block", fontSize: 16, fontWeight: 600 }}>{entry.start}</span>
        <span style={{ display: "block", fontSize: 13, color: color.muted }}>{entry.end}</span>
      </span>
      <span style={{ width: 10, height: 10, marginTop: 6, borderRadius: 99, backgroundColor: color.sage }} />
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: "block", fontSize: 17, fontWeight: 500, whiteSpace: "nowrap" }}>{entry.name}</span>
        <span style={{ display: "block", fontSize: 14.5, color: color.muted, whiteSpace: "nowrap" }}>{entry.service}</span>
        <span style={{ display: "flex", gap: 6, marginTop: 6 }}>
          <Badge tone={statusTone(entry.status)} size={12}>
            {entry.status}
          </Badge>
          {entry.confirmed ? (
            <Badge tone="solid" size={12}>
              Müşteri onayladı
            </Badge>
          ) : null}
        </span>
      </span>
      <ChevronRight size={18} strokeWidth={2} color={color.muted} style={{ marginTop: 4 }} />
    </div>
  );
}

/**
 * Gün ajandası. `rows` sırasıyla çizilir; `extra` (yeni satır) `insertAt`
 * sırasına `insert` 0–1 oranında açılarak girer.
 */
export function MobileAgenda({
  rows,
  glow,
  chips = false,
  inserted,
}: {
  rows: Entry[];
  /** Vurgulanan satırın adı ve oranı. */
  glow?: { name: string; value: number };
  chips?: boolean;
  inserted?: { name: string; value: number };
}) {
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: sans, color: color.ink }}>
      <TitleBar />
      <Segmented active="Ajanda" />
      <DateStrip />
      {chips ? (
        <div style={{ position: "absolute", top: 244, left: 20, display: "flex", gap: 8 }}>
          {["Tümü", ...DOCTORS].map((c, i) => (
            <span
              key={c}
              style={{
                padding: "6px 14px",
                borderRadius: 99,
                fontSize: 14,
                fontWeight: 600,
                whiteSpace: "nowrap",
                border: `1.5px solid ${i === 0 ? color.sageDeep : color.line}`,
                backgroundColor: i === 0 ? color.sageDeep : color.raised,
                color: i === 0 ? "#fff" : color.ink,
              }}
            >
              {c}
            </span>
          ))}
        </div>
      ) : null}
      <div
        style={{
          position: "absolute",
          top: chips ? 292 : 250,
          left: 14,
          right: 14,
          borderRadius: 22,
          border: `1.5px solid ${color.line}`,
          backgroundColor: color.raised,
          overflow: "hidden",
        }}
      >
        {rows.map((entry, i) => {
          const isInserted = inserted?.name === entry.name;
          const value = isInserted ? inserted.value : 1;
          if (isInserted && value <= 0) return null;
          return (
            <div key={entry.name} style={{ height: 92 * value, overflow: "hidden", opacity: value }}>
              <AgendaRow entry={entry} glow={glow?.name === entry.name ? glow.value : 0} last={i === rows.length - 1} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Hafta sekmesinde arama: tarih satırı soluk, alan dolu, sonuçlar güne göre. */
export function MobileSearch({ term, sections }: { term: string; sections: { title: string; rows: Entry[] }[] }) {
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: sans, color: color.ink }}>
      <TitleBar />
      <Segmented active="Hafta" />
      <div
        style={{
          position: "absolute",
          top: 176,
          left: 12,
          right: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: 0.4,
          fontSize: 16,
          fontWeight: 600,
        }}
      >
        <ChevronLeft size={22} strokeWidth={2.2} color={color.sageDeep} />
        2 – 8 Kasım
        <ChevronRight size={22} strokeWidth={2.2} color={color.sageDeep} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 214,
          left: 16,
          right: 16,
          height: 44,
          borderRadius: 12,
          border: `1.5px solid ${color.sageDeep}`,
          boxShadow: `0 0 0 3px ${color.sageSoft}`,
          backgroundColor: color.raised,
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "0 12px",
          fontSize: 17,
        }}
      >
        <Search size={18} strokeWidth={2.2} color={color.muted} />
        <span style={{ flex: 1 }}>
          {term}
          <span style={{ display: "inline-block", width: 2, height: 20, marginLeft: 1, verticalAlign: "middle", backgroundColor: color.sageDeep }} />
        </span>
        <X size={18} strokeWidth={2.2} color={color.muted} />
      </div>
      <div style={{ position: "absolute", top: 276, left: 14, right: 14 }}>
        {sections.map((section) => (
          <div key={section.title} style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: color.muted, margin: "0 6px 8px" }}>{section.title}</div>
            <div style={{ borderRadius: 18, border: `1.5px solid ${color.line}`, backgroundColor: color.raised, overflow: "hidden" }}>
              {section.rows.map((entry, i) => (
                <AgendaRow key={entry.start + entry.service} entry={entry} last={i === section.rows.length - 1} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Web takvimi: gün görünümü, hekim sütunları ---------------- */

export const WEB_GRID = { header: 64, columns: 44, gutter: 64, hour: 58, first: 9 } as const;

const toHours = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h + m / 60;
};

export function WebBlock({
  entry,
  colWidth,
  glow = 0,
  style,
}: {
  entry: Entry;
  colWidth: number;
  glow?: number;
  style?: CSSProperties;
}) {
  const top = WEB_GRID.header + WEB_GRID.columns + (toHours(entry.start) - WEB_GRID.first) * WEB_GRID.hour + 2;
  const height = (toHours(entry.end) - toHours(entry.start)) * WEB_GRID.hour - 4;
  // Yarım saatlik blokta tek satır: ad + saat. 45 dakikada rozet de sığar.
  const short = height < 32;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: WEB_GRID.gutter + entry.doctor * colWidth + 5,
        width: colWidth - 10,
        height,
        boxSizing: "border-box",
        borderRadius: 9,
        backgroundColor: glow > 0 ? color.sageSoft : "#F1F4EF",
        border: `1.5px solid ${glow > 0 ? color.sageDeep : color.line}`,
        borderLeft: `5px solid ${glow > 0 ? color.sageDeep : color.sage}`,
        boxShadow: glow > 0 ? `0 0 0 ${5 * glow}px rgba(94,120,86,0.2)` : "none",
        padding: short ? "0 9px" : height < 48 ? "2px 9px" : "5px 9px",
        display: "flex",
        flexDirection: short ? "row" : "column",
        alignItems: short ? "center" : "stretch",
        gap: short ? 6 : 1,
        overflow: "hidden",
        ...style,
      }}
    >
      <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
        <span style={{ fontSize: 14.5, fontWeight: 700, whiteSpace: "nowrap" }}>{entry.name}</span>
        {short ? null : (
          <Badge tone={entry.confirmed ? "solid" : statusTone(entry.status)} size={10.5}>
            {entry.confirmed ? "Müşteri onayladı" : entry.status}
          </Badge>
        )}
      </span>
      <span style={{ fontSize: 12, color: color.muted, whiteSpace: "nowrap" }}>
        {entry.start} · {entry.service}
      </span>
    </div>
  );
}

/** Web gün görünümü; `rows` dışındaki blok çağırandan (`children`). */
export function WebDay({ width, rows, hours = 9, children }: { width: number; rows: Entry[]; hours?: number; children?: ReactNode }) {
  const colWidth = (width - WEB_GRID.gutter - 12) / 2;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: sans, color: color.ink }}>
      <div style={{ position: "absolute", top: 16, left: 20, right: 20, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: serif, fontSize: 25, fontWeight: 600 }}>5 Kasım Perşembe</span>
        <span style={{ display: "flex", gap: 3, padding: 3, borderRadius: 10, border: `1.5px solid ${color.line}`, backgroundColor: color.raised }}>
          {["Gün", "Hafta"].map((v, i) => (
            <span
              key={v}
              style={{
                padding: "4px 12px",
                borderRadius: 7,
                fontSize: 14,
                fontWeight: 600,
                backgroundColor: i === 0 ? color.sage : "transparent",
                color: i === 0 ? "#fff" : color.ink,
              }}
            >
              {v}
            </span>
          ))}
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          top: WEB_GRID.header,
          left: WEB_GRID.gutter,
          right: 12,
          height: WEB_GRID.columns,
          display: "flex",
          borderBottom: `1.5px solid ${color.line}`,
        }}
      >
        {DOCTORS.map((d) => (
          <span key={d} style={{ width: colWidth, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14.5, fontWeight: 700 }}>
            {d}
          </span>
        ))}
      </div>
      {Array.from({ length: hours }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: WEB_GRID.header + WEB_GRID.columns + i * WEB_GRID.hour,
            left: 0,
            right: 12,
            height: WEB_GRID.hour,
            borderTop: i === 0 ? "none" : `1px solid ${color.fill}`,
          }}
        >
          <span style={{ position: "absolute", left: 14, top: 4, fontSize: 12.5, color: color.muted }}>
            {String(WEB_GRID.first + i).padStart(2, "0")}:00
          </span>
        </div>
      ))}
      <div
        style={{
          position: "absolute",
          top: WEB_GRID.header + WEB_GRID.columns,
          bottom: 0,
          left: WEB_GRID.gutter + colWidth,
          borderLeft: `1px solid ${color.fill}`,
        }}
      />
      {rows.map((entry) => (
        <WebBlock key={entry.name} entry={entry} colWidth={colWidth} />
      ))}
      {children}
    </div>
  );
}

export const webColWidth = (width: number) => (width - WEB_GRID.gutter - 12) / 2;
