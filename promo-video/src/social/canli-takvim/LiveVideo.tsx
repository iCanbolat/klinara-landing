import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";

import { progress } from "../../anim";
import { PhoneFrame, WebsiteFrame } from "../../components/devices";
import { Accent } from "../../components/scene";
import { Sfx, Tap } from "../../components/ui";
import { color, sans, serif, shadow } from "../../theme";
import { SlideChrome } from "../telefon-maliyeti/SlideChrome";
import { DAY, type Entry, MobileAgenda, Scaled, WebBlock, WebDay, WEB_GRID, webColWidth, zeynep } from "./screens";
import { TOTAL } from "./slides";

/**
 * Carousel'in 4. slaytı: solda resepsiyonun web takvimi, sağda hekimin
 * iPhone'u (yalnız kendi randevuları). Üç olay: resepsiyon 15:00'e randevu
 * ekler → hekimin ajandasına düşer; resepsiyon "Geldi" işaretler → rozet
 * değişir; hasta WhatsApp'tan onaylar → iki ekranda da onay rozeti.
 * Başlık ilk karede tam görünür.
 */
export const LIVE_VIDEO_FRAMES = 255;

const WEB = { x: 40, y: 450, w: 620, h: 600 } as const;
const PAGE_Y = WEB.y + 64;
const PHONE = { x: 690, y: 470, w: 340 } as const;

const T = { add: 26, addPhone: 40, arrive: 98, arrivePhone: 110, confirm: 168, confirmPhone: 178 } as const;

const colWidth = webColWidth(WEB.w);
const blockCenter = (entry: Entry) => {
  const [h, m] = entry.start.split(":").map(Number);
  const [eh, em] = entry.end.split(":").map(Number);
  const top = WEB_GRID.header + WEB_GRID.columns + (h + m / 60 - WEB_GRID.first) * WEB_GRID.hour;
  const height = (eh + em / 60 - (h + m / 60)) * WEB_GRID.hour;
  return { x: WEB.x + WEB_GRID.gutter + entry.doctor * colWidth + colWidth / 2, y: PAGE_Y + top + height / 2 };
};

const sule = DAY.find((e) => e.name === "Şule Aydın")!;
const selin = DAY.find((e) => e.name === "Selin Koç")!;

/** Olayı anlatan alt yazı; bir sonraki olayla yer değiştirir. */
const CAPTIONS = [
  { at: T.add, text: "Resepsiyon 15:00'e randevu ekledi" },
  { at: T.arrive, text: "Selin Koç “Geldi” olarak işaretlendi" },
  { at: T.confirm, text: "Şule Aydın WhatsApp'tan onayladı" },
];

export function LiveVideo() {
  const frame = useCurrentFrame();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const pulse = (at: number) => interpolate(frame, [at, at + 6, at + 50], [0, 1, 0], clamp);

  const added = frame >= T.add;
  const arrived = frame >= T.arrive;
  const confirmedWeb = frame >= T.confirm;
  const confirmedPhone = frame >= T.confirmPhone;

  const webRows = DAY.map((e) => ({
    ...e,
    status: e.name === selin.name && arrived ? ("Geldi" as const) : e.status,
    confirmed: e.name === sule.name && confirmedWeb,
  }));
  const phoneRows = zeynep(DAY).map((e) => ({
    ...e,
    status: e.name === selin.name && frame >= T.arrivePhone ? ("Geldi" as const) : e.status,
    confirmed: e.name === sule.name && confirmedPhone,
  }));

  const phoneGlow =
    frame >= T.confirmPhone
      ? { name: sule.name, value: pulse(T.confirmPhone) }
      : frame >= T.arrivePhone
        ? { name: selin.name, value: pulse(T.arrivePhone) }
        : { name: sule.name, value: pulse(T.addPhone) };
  const webGlow = (entry: Entry) =>
    entry.name === sule.name ? Math.max(pulse(T.add), pulse(T.confirm)) : entry.name === selin.name ? pulse(T.arrive) : 0;

  const caption = [...CAPTIONS].reverse().find((c) => frame >= c.at);
  const captionIn = caption === undefined ? 0 : progress(frame, caption.at, 10);
  const music = (f: number) =>
    interpolate(f, [0, 12, LIVE_VIDEO_FRAMES - 24, LIVE_VIDEO_FRAMES - 1], [0, 0.6, 0.6, 0], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: color.surface, fontFamily: sans, color: color.ink }}>
      <div style={{ position: "absolute", left: 48, right: 48, top: 400, bottom: 56, borderRadius: 48, backgroundColor: color.sageSoft }} />
      <div style={{ position: "absolute", left: 80, right: 80, top: 96 }}>
        <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 76, lineHeight: 1.08, letterSpacing: "-0.02em" }}>
          Resepsiyon yazar,
          <br />
          <Accent>hekim anında görür.</Accent>
        </div>
        <div style={{ marginTop: 22, fontSize: 40, lineHeight: 1.3, color: color.muted, fontWeight: 500 }}>Sayfayı yenilemeye gerek yok.</div>
      </div>

      <WebsiteFrame
        width={WEB.w}
        height={WEB.h}
        style={{ left: WEB.x, top: WEB.y }}
        url={<span style={{ fontSize: 19 }}>yonetim.klinara.app/takvim</span>}
      >
        <WebDay width={WEB.w} rows={[]} hours={8}>
          {webRows
            .filter((e) => e.name !== sule.name || added)
            .map((e) => (
              <WebBlock
                key={e.name}
                entry={e}
                colWidth={colWidth}
                glow={webGlow(e)}
                style={e.name === sule.name ? { opacity: progress(frame, T.add, 8), scale: `${0.94 + progress(frame, T.add, 10) * 0.06}` } : undefined}
              />
            ))}
        </WebDay>
      </WebsiteFrame>

      <PhoneFrame width={PHONE.w} style={{ left: PHONE.x, top: PHONE.y }}>
        <Scaled width={PHONE.w * 0.952} height={720}>
          <MobileAgenda rows={phoneRows} glow={phoneGlow} inserted={{ name: sule.name, value: progress(frame, T.addPhone, 14) }} />
        </Scaled>
      </PhoneFrame>

      <div style={{ position: "absolute", left: 60, top: 1090, display: "flex", alignItems: "center", gap: 10, fontSize: 20, fontWeight: 700, letterSpacing: "0.08em", color: color.sageDeep }}>
        <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: color.sageDeep, opacity: 0.5 + 0.5 * Math.abs(Math.sin(frame / 9)) }} />
        CANLI
      </div>
      {caption !== undefined ? (
        <div
          key={caption.at}
          style={{
            position: "absolute",
            left: 60,
            top: 1130,
            padding: "18px 24px",
            borderRadius: 20,
            backgroundColor: color.raised,
            boxShadow: shadow.card,
            fontSize: 27,
            fontWeight: 600,
            opacity: captionIn,
            translate: `0px ${(1 - captionIn) * 14}px`,
          }}
        >
          {caption.text}
        </div>
      ) : null}

      <Tap x={blockCenter(sule).x} y={blockCenter(sule).y} at={T.add - 4} />
      <Tap x={blockCenter(selin).x} y={blockCenter(selin).y} at={T.arrive - 4} />

      <SlideChrome index={4} total={TOTAL} swipeHint={false} />

      <Sfx name="tap" at={T.add - 4} volume={0.25} />
      <Sfx name="tap" at={T.arrive - 4} volume={0.25} />
      <Sfx name="chime" at={T.confirm} volume={0.3} />
      <Audio name="Fon müziği" src={staticFile("audio/klinara-calm.wav")} volume={music} />
    </AbsoluteFill>
  );
}
