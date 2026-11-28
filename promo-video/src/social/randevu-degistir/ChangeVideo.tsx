import { PhoneOff } from "lucide-react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";

import { progress } from "../../anim";
import { PhoneFrame } from "../../components/devices";
import { Accent } from "../../components/scene";
import { FloatingChip, Sfx, Tap } from "../../components/ui";
import { clinic, patient } from "../../data";
import { color, sans, serif, shadow } from "../../theme";
import { SlideChrome } from "../telefon-maliyeti/SlideChrome";
import {
  ACTIONS,
  appt,
  ChatHeader,
  CREATED_BUTTONS,
  CreatedMessage,
  DAYS,
  DayPill,
  Message,
  PAGE,
  SelfServicePage,
  StaffToast,
} from "./screens";
import { TOTAL } from "./slides";

/**
 * Carousel'in 4. slaytı: hasta oluşturma mesajındaki "Randevuyu değiştir"e
 * dokunur, randevu sayfasında "Saati değiştir" → Cuma 17:30 seçer. Sağdaki
 * klinik takviminde aynı kayıt Perşembe 15:00'ten Cuma 17:30'a taşınır ve
 * panelde "Randevu saati değiştirildi" bildirimi çıkar. Başlık ilk karede tam.
 */
export const CHANGE_VIDEO_FRAMES = 285;

const PHONE = { x: 56, y: 440, w: 440 } as const;
const SX = PHONE.x + PHONE.w * 0.024;
const SY = PHONE.y + PHONE.w * 0.024;

const T = {
  chatTap: 30,
  pageIn: 36,
  rescheduleTap: 70,
  pickerIn: 74,
  dayTap: 102,
  slotTap: 126,
  saved: 134,
  move: 140,
  toast: 150,
  chip: 196,
} as const;

/** Dokunuş noktaları (sahne koordinatı), `screens.tsx` ölçülerinden. */
const reschedule = ACTIONS[1];
const dayWidth = (PHONE.w * 0.952 - 2 * PAGE.side - 6 * 6) / 7;
const slotWidth = (PHONE.w * 0.952 - 2 * PAGE.side - 2 * PAGE.slotGap) / 3;
const TAPS = {
  chat: { x: SX + 14 + 180, y: SY + 506 },
  reschedule: { x: SX + PAGE.side + reschedule.x + reschedule.w / 2, y: SY + PAGE.actionsTop + 22 },
  day: { x: SX + PAGE.side + DAYS.findIndex((d) => d.day === 6) * (dayWidth + 6) + dayWidth / 2, y: SY + PAGE.daysTop + PAGE.dayH / 2 },
  slot: { x: SX + PAGE.side + slotWidth / 2, y: SY + PAGE.slotsTop + 79 + 23 + PAGE.slotH / 2 },
} as const;

/* Klinik takvimi: iki gün, 14:00–19:00. */
const CAL = { x: 530, y: 450, w: 500 } as const;
const CAL_TOP = 108;
const HOUR = 80;
const FIRST = 14;
const GUTTER = 58;
const COL = (CAL.w - GUTTER - 14) / 2;

type Block = { col: 0 | 1; start: number; hours: number; name: string; service: string };

const OTHERS: Block[] = [
  { col: 0, start: 14, hours: 0.5, name: "Can Öztürk", service: "Muayene ve Kontrol" },
  { col: 0, start: 16.5, hours: 0.5, name: "Elif Kaya", service: "Kompozit Dolgu" },
  { col: 0, start: 18, hours: 0.5, name: "Mert Aksoy", service: "Muayene ve Kontrol" },
  { col: 1, start: 14, hours: 1, name: "Ayşe Tan", service: "Diş Beyazlatma" },
  { col: 1, start: 15.5, hours: 0.5, name: "Burak Demir", service: "Muayene ve Kontrol" },
  { col: 1, start: 16.25, hours: 0.5, name: "Selin Koç", service: "Kompozit Dolgu" },
];

const clock = (h: number) => `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;
const blockTop = (start: number) => CAL_TOP + (start - FIRST) * HOUR + 3;
const blockLeft = (col: number) => GUTTER + col * COL + 5;

function BlockView({ block, x, y, accent = 0 }: { block: Block; x?: number; y?: number; accent?: number }) {
  // Yarım saatlik blokta ikinci satıra yer yok: yalnız ad ve saat.
  const short = block.hours < 0.75;
  return (
    <div
      style={{
        position: "absolute",
        left: x ?? blockLeft(block.col),
        top: y ?? blockTop(block.start),
        width: COL - 10,
        height: block.hours * HOUR - 6,
        boxSizing: "border-box",
        borderRadius: 10,
        backgroundColor: accent > 0 ? color.sageSoft : "#F1F4EF",
        border: `1.5px solid ${accent > 0 ? color.sageDeep : color.line}`,
        borderLeft: `5px solid ${accent > 0 ? color.sageDeep : color.sage}`,
        boxShadow: accent > 0 ? `0 0 0 ${4 * accent}px rgba(94,120,86,0.18)` : "none",
        padding: short ? "0 10px" : "5px 10px",
        display: short ? "flex" : "block",
        alignItems: "center",
        gap: 8,
        overflow: "hidden",
        zIndex: accent > 0 ? 2 : 1,
      }}
    >
      {short ? <span style={{ fontSize: 12.5, color: color.muted }}>{clock(block.start)}</span> : null}
      <div style={{ fontSize: 15, fontWeight: 700, whiteSpace: "nowrap" }}>{block.name}</div>
      {short ? null : (
        <div style={{ fontSize: 12.5, color: color.muted, whiteSpace: "nowrap" }}>
          {clock(block.start)} · {block.service}
        </div>
      )}
    </div>
  );
}

function Calendar({ moved, ghost }: { moved: number; ghost: number }) {
  const start = interpolate(moved, [0, 1], [15, 17.5]);
  const x = interpolate(moved, [0, 1], [blockLeft(0), blockLeft(1)]);
  const lift = Math.sin(moved * Math.PI) * -10;
  const self: Block = { col: 1, start, hours: 0.75, name: patient.name, service: appt.service };
  return (
    <div
      style={{
        position: "absolute",
        left: CAL.x,
        top: CAL.y,
        width: CAL.w,
        height: CAL_TOP + 5 * HOUR + 14,
        borderRadius: 24,
        backgroundColor: color.raised,
        boxShadow: shadow.device,
        overflow: "hidden",
        fontFamily: sans,
        color: color.ink,
      }}
    >
      <div style={{ position: "absolute", top: 18, left: 22, right: 22, display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <span style={{ fontFamily: serif, fontSize: 26, fontWeight: 600 }}>Takvim</span>
        <span style={{ fontSize: 15, color: color.muted }}>yonetim.klinara.app</span>
      </div>
      <div style={{ position: "absolute", top: 62, left: GUTTER, right: 14, height: 40, display: "flex", borderBottom: `1.5px solid ${color.line}` }}>
        {["Per 5 Kas", "Cum 6 Kas"].map((d) => (
          <span key={d} style={{ width: COL, textAlign: "center", fontSize: 16, fontWeight: 700 }}>
            {d}
          </span>
        ))}
      </div>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{ position: "absolute", top: CAL_TOP + i * HOUR, left: 0, right: 14, height: HOUR, borderTop: i === 0 ? "none" : `1px solid ${color.fill}` }}>
          <span style={{ position: "absolute", left: 12, top: 4, fontSize: 13, color: color.muted }}>{clock(FIRST + i)}</span>
        </div>
      ))}
      <div style={{ position: "absolute", top: CAL_TOP, bottom: 0, left: GUTTER + COL, borderLeft: `1px solid ${color.fill}` }} />

      {OTHERS.map((b) => (
        <BlockView key={b.name} block={b} />
      ))}
      {ghost > 0 ? (
        <div
          style={{
            position: "absolute",
            left: blockLeft(0),
            top: blockTop(15),
            width: COL - 10,
            height: 0.75 * HOUR - 6,
            boxSizing: "border-box",
            borderRadius: 10,
            border: `2px dashed ${color.line}`,
            opacity: ghost,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 13,
            color: color.muted,
          }}
        >
          15:00 boşaldı
        </div>
      ) : null}
      <BlockView block={self} x={x} y={blockTop(start) + lift} accent={1} />
    </div>
  );
}

export function ChangeVideo() {
  const frame = useCurrentFrame();
  const page = progress(frame, T.pageIn, 14);
  const pickerOpacity = progress(frame, T.pickerIn, 10) * (1 - progress(frame, T.saved + 6, 10));
  const saved = frame >= T.saved;
  const flash = saved
    ? interpolate(frame, [T.saved, T.saved + 6, T.saved + 70], [0, 1, 0.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 0;
  const moved = progress(frame, T.move, 22);
  const ghost = interpolate(frame, [T.move, T.move + 8, T.move + 90, T.move + 110], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const toast = progress(frame, T.toast, 14);
  const chip = progress(frame, T.chip, 16);
  const music = (f: number) =>
    interpolate(f, [0, 12, CHANGE_VIDEO_FRAMES - 24, CHANGE_VIDEO_FRAMES - 1], [0, 0.6, 0.6, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const pressed =
    frame >= T.rescheduleTap - 2 && frame < T.rescheduleTap + 6 ? ("reschedule" as const) : undefined;

  return (
    <AbsoluteFill style={{ backgroundColor: color.surface, fontFamily: sans, color: color.ink }}>
      <div style={{ position: "absolute", left: 48, right: 48, top: 400, bottom: 56, borderRadius: 48, backgroundColor: color.sageSoft }} />
      <div style={{ position: "absolute", left: 80, right: 80, top: 96 }}>
        <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 76, lineHeight: 1.08, letterSpacing: "-0.02em" }}>
          Hasta yeni saati
          <br />
          <Accent>kendisi seçer.</Accent>
        </div>
        <div style={{ marginTop: 22, fontSize: 40, lineHeight: 1.3, color: color.muted, fontWeight: 500 }}>
          Klinik takvimi anında güncellenir.
        </div>
      </div>

      <PhoneFrame width={PHONE.w} style={{ left: PHONE.x, top: PHONE.y }} screenColor={color.chat}>
        <div style={{ position: "absolute", inset: 0, fontFamily: sans, color: color.ink, translate: `${-page * 100}% 0px` }}>
          <ChatHeader />
          <DayPill top={160}>Bugün</DayPill>
          <Message
            top={204}
            time="11:42"
            buttons={CREATED_BUTTONS}
            highlight={frame >= T.chatTap - 4 ? 0 : undefined}
            pressed={frame >= T.chatTap - 2 && frame < T.chatTap + 6}
          >
            <CreatedMessage />
          </Message>
        </div>
        <div style={{ position: "absolute", inset: 0, translate: `${(1 - page) * 100}% 0px` }}>
          <SelfServicePage
            when={saved ? appt.next.long : appt.old.long}
            flash={flash}
            pressed={pressed}
            picker={
              frame >= T.pickerIn && pickerOpacity > 0
                ? { day: frame >= T.dayTap ? 6 : 5, selected: frame >= T.slotTap ? "17:30" : undefined, opacity: pickerOpacity }
                : undefined
            }
          />
        </div>
      </PhoneFrame>

      <Calendar moved={moved} ghost={ghost} />

      <StaffToast
        title="Randevu saati değiştirildi"
        body={`${patient.name} · Cum 6 Kas 17:30 · ${clinic.branch}`}
        style={{ left: CAL.x, width: CAL.w, boxSizing: "border-box", top: 1000, opacity: toast, translate: `0px ${(1 - toast) * 20}px` }}
      />
      <FloatingChip
        icon={<PhoneOff size={24} strokeWidth={2.2} />}
        style={{ left: CAL.x, top: 1140, opacity: chip, translate: `0px ${(1 - chip) * 16}px` }}
      >
        Telefon hiç çalmadı.
      </FloatingChip>

      <Tap x={TAPS.chat.x} y={TAPS.chat.y} at={T.chatTap} />
      <Tap x={TAPS.reschedule.x} y={TAPS.reschedule.y} at={T.rescheduleTap} />
      <Tap x={TAPS.day.x} y={TAPS.day.y} at={T.dayTap} />
      <Tap x={TAPS.slot.x} y={TAPS.slot.y} at={T.slotTap} />

      <SlideChrome index={4} total={TOTAL} swipeHint={false} />

      <Sfx name="tap" at={T.chatTap} volume={0.25} />
      <Sfx name="tap" at={T.rescheduleTap} volume={0.25} />
      <Sfx name="tap" at={T.dayTap} volume={0.25} />
      <Sfx name="tap" at={T.slotTap} volume={0.25} />
      <Sfx name="chime" at={T.toast} volume={0.3} />
      <Audio name="Fon müziği" src={staticFile("audio/klinara-calm.wav")} volume={music} />
    </AbsoluteFill>
  );
}
