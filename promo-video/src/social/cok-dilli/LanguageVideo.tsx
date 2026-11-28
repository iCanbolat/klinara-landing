import { Check, Link2, MapPin, Sparkles, CalendarClock } from "lucide-react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";

import { progress, stepIndex } from "../../anim";
import { WebsiteFrame } from "../../components/devices";
import { Accent } from "../../components/scene";
import { FloatingChip, Sfx, Tap } from "../../components/ui";
import { clinic } from "../../data";
import { color, sans, serif } from "../../theme";
import { SlideChrome } from "../telefon-maliyeti/SlideChrome";
import { Flag, LOCALES, UI, type Locale } from "./locale";
import { SwitcherPill, TOTAL } from "./slides";

/**
 * Carousel'in 2. slaytı: kliniğin randevu sayfasında hasta dil seçiciden
 * English → Deutsch → Русский seçer; arayüz ve hizmet adları o dile geçer,
 * adres `/en`, `/de`, `/ru` olur. Başlık ilk karede tam görünür: Instagram
 * videoyu ilk kareden oynatır ve kapak olarak o kareyi gösterir.
 */
export const LANGUAGE_VIDEO_FRAMES = 255;

const WEB = { x: 40, y: 452, w: 1000, h: 940 } as const;
const PAGE_Y = WEB.y + 64;
/** Dil seçici sağ üstte sabit; menü onun altında, sağa yaslı. */
const SWITCH = { right: 36, w: 108, h: 44, top: 17 } as const;
const MENU = { w: 250, top: 72, item: 54 } as const;

/** Her geçiş: menü açılır (`open`), dil seçilir (`pick`). */
const SWITCHES: { to: Locale; open: number; pick: number }[] = [
  { to: "en", open: 36, pick: 56 },
  { to: "de", open: 104, pick: 124 },
  { to: "ru", open: 172, pick: 192 },
];
const PICKS = [0, ...SWITCHES.map((s) => s.pick)];

const switchCenter = { x: WEB.x + WEB.w - SWITCH.right - SWITCH.w / 2, y: PAGE_Y + SWITCH.top + SWITCH.h / 2 };
const itemCenter = (locale: Locale) => ({
  x: WEB.x + WEB.w - SWITCH.right - MENU.w / 2,
  y: PAGE_Y + MENU.top + 6 + MENU.item * (LOCALES.indexOf(locale) + 0.5),
});

const CARD = { x: 30, y: 150, w: 610 } as const;
const SUMMARY = { x: 670, y: 150, w: 300 } as const;

/** Sayfanın dile bağlı kısmı: adım sayacı, hizmet kartı, özet. */
function Page({ locale }: { locale: Locale }) {
  const ui = UI[locale];
  return (
    <>
      <div style={{ position: "absolute", top: 98, left: CARD.x, right: 30, display: "flex", alignItems: "center", gap: 10 }}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {i > 0 ? <span style={{ width: 14, height: 2, backgroundColor: color.line }} /> : null}
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: 99,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 15,
                fontWeight: 700,
                backgroundColor: i === 0 ? color.sage : color.raised,
                border: i === 0 ? "none" : `2px solid ${i === 1 ? color.sageDeep : color.line}`,
                color: i === 1 ? color.ink : color.muted,
                boxShadow: i === 1 ? `0 0 0 4px ${color.sageSoft}` : "none",
              }}
            >
              {i === 0 ? <Check size={18} color="#fff" strokeWidth={3} /> : i + 1}
            </span>
            {i === 1 ? <span style={{ fontSize: 18, fontWeight: 700 }}>{ui.stepService}</span> : null}
          </div>
        ))}
        <span style={{ marginLeft: "auto", fontSize: 17, color: color.muted }}>{ui.counter}</span>
      </div>

      <div
        style={{
          position: "absolute",
          left: CARD.x,
          top: CARD.y,
          width: CARD.w,
          boxSizing: "border-box",
          padding: "28px 28px 18px",
          borderRadius: 24,
          backgroundColor: color.raised,
          border: `1.5px solid ${color.line}`,
        }}
      >
        <div style={{ fontSize: 31, fontWeight: 700 }}>{ui.serviceTitle}</div>
        <div style={{ marginTop: 8, fontSize: 19, lineHeight: 1.4, color: color.muted }}>{ui.serviceSubtitle}</div>
        {ui.categories.map((category) => (
          <div key={category.name} style={{ marginTop: 22 }}>
            <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.1em", color: color.muted, marginBottom: 10 }}>{category.name}</div>
            {category.services.map((service) => (
              <div
                key={service.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  height: 66,
                  marginBottom: 10,
                  padding: "0 20px",
                  borderRadius: 18,
                  border: `2px solid ${color.line}`,
                }}
              >
                <span style={{ width: 26, height: 26, borderRadius: 99, border: `2px solid ${color.line}`, flexShrink: 0 }} />
                <span style={{ flex: 1, fontSize: 21, fontWeight: 600, whiteSpace: "nowrap" }}>{service.name}</span>
                <span style={{ fontSize: 18, color: color.muted }}>
                  {service.minutes} {ui.minutes}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: SUMMARY.x,
          top: SUMMARY.y,
          width: SUMMARY.w,
          boxSizing: "border-box",
          borderRadius: 24,
          backgroundColor: color.raised,
          border: `1.5px solid ${color.line}`,
          boxShadow: "0 10px 30px -18px rgba(46,53,50,0.25)",
          padding: "22px 24px 10px",
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>{ui.summaryTitle}</div>
        {[
          { icon: <MapPin size={20} strokeWidth={2} />, label: ui.branch, value: clinic.branch },
          { icon: <Sparkles size={20} strokeWidth={2} />, label: ui.service },
          { icon: <CalendarClock size={20} strokeWidth={2} />, label: ui.datetime },
        ].map(({ icon, label, value }, i) => (
          <div key={label} style={{ display: "flex", gap: 14, padding: "16px 0", borderTop: i === 0 ? "none" : `1.5px solid ${color.fill}` }}>
            <span style={{ color: color.muted, paddingTop: 2 }}>{icon}</span>
            <span>
              <span style={{ display: "block", fontSize: 14, fontWeight: 600, letterSpacing: "0.1em", color: color.muted }}>{label}</span>
              <span style={{ display: "block", marginTop: 4, fontSize: 19, fontWeight: value ? 600 : 400, color: value ? color.ink : color.muted }}>
                {value ?? ui.summaryEmpty}
              </span>
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

function Menu({ current, opacity }: { current: Locale; opacity: number }) {
  return (
    <div
      style={{
        position: "absolute",
        top: MENU.top,
        right: SWITCH.right,
        width: MENU.w,
        padding: "6px 0",
        borderRadius: 16,
        border: `1.5px solid ${color.line}`,
        backgroundColor: color.surface,
        boxShadow: "0 18px 40px -16px rgba(46,53,50,0.35)",
        opacity,
        translate: `0px ${(1 - opacity) * -8}px`,
        zIndex: 2,
      }}
    >
      {LOCALES.map((locale) => (
        <div
          key={locale}
          style={{
            height: MENU.item,
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "0 18px",
            fontSize: 19,
            fontWeight: locale === current ? 700 : 500,
          }}
        >
          <Flag locale={locale} width={28} />
          <span style={{ flex: 1 }}>{UI[locale].native}</span>
          {locale === current ? <Check size={20} strokeWidth={2.6} color={color.sageDeep} /> : null}
        </div>
      ))}
    </div>
  );
}

export function LanguageVideo() {
  const frame = useCurrentFrame();
  const index = stepIndex(frame, PICKS);
  const current = LOCALES[index];
  const previous = LOCALES[Math.max(0, index - 1)];
  const swap = index === 0 ? 1 : progress(frame, PICKS[index], 14);
  const flash = index === 0 ? 0 : interpolate(frame, [PICKS[index], PICKS[index] + 6, PICKS[index] + 40], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const open = SWITCHES.find((s) => frame >= s.open && frame < s.pick + 3);
  const chip = progress(frame, 72, 16);
  const fadeOut = (f: number) =>
    interpolate(f, [0, 12, LANGUAGE_VIDEO_FRAMES - 24, LANGUAGE_VIDEO_FRAMES - 1], [0, 0.6, 0.6, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: color.surface, fontFamily: sans, color: color.ink }}>
      <div style={{ position: "absolute", left: 48, right: 48, top: 400, bottom: 56, borderRadius: 48, backgroundColor: color.sageSoft }} />
      <div style={{ position: "absolute", left: 80, right: 80, top: 96 }}>
        <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 76, lineHeight: 1.08, letterSpacing: "-0.02em" }}>
          Aynı sayfa,
          <br />
          <Accent>dört dil.</Accent>
        </div>
        <div style={{ marginTop: 22, fontSize: 40, lineHeight: 1.3, color: color.muted, fontWeight: 500 }}>
          Hasta dilini sağ üstten seçer.
        </div>
      </div>

      <WebsiteFrame
        width={WEB.w}
        height={WEB.h}
        style={{ left: WEB.x, top: WEB.y }}
        url={
          <span style={{ whiteSpace: "nowrap" }}>
            {clinic.domain}
            {UI[current].path === "" ? null : (
              <span
                style={{
                  color: color.sageDeep,
                  fontWeight: 700,
                  padding: "1px 3px",
                  margin: "0 -3px",
                  borderRadius: 6,
                  backgroundColor: `rgba(234,240,231,${flash})`,
                }}
              >
                {UI[current].path}
              </span>
            )}
            /randevu
          </span>
        }
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 78,
            borderBottom: `1.5px solid ${color.line}`,
            display: "flex",
            alignItems: "center",
            padding: `0 ${SWITCH.right}px`,
            gap: 22,
          }}
        >
          <span style={{ flex: 1, fontSize: 25, fontWeight: 700 }}>{clinic.name}</span>
          <span style={{ fontSize: 17, color: color.muted }}>{UI[current].backToSite}</span>
          <span style={{ width: SWITCH.w, display: "flex", justifyContent: "flex-end" }}>
            <SwitcherPill locale={current} />
          </span>
        </div>

        {swap < 1 ? (
          <div style={{ position: "absolute", inset: 0, opacity: 1 - swap }}>
            <Page locale={previous} />
          </div>
        ) : null}
        <div style={{ position: "absolute", inset: 0, opacity: swap, translate: `0px ${(1 - swap) * 12}px` }}>
          <Page locale={current} />
        </div>

        {open ? <Menu current={current} opacity={progress(frame, open.open, 6)} /> : null}
      </WebsiteFrame>

      {SWITCHES.map((s) => (
        <Tap key={`open-${s.to}`} x={switchCenter.x} y={switchCenter.y} at={s.open} />
      ))}
      {SWITCHES.map((s) => (
        <Tap key={`pick-${s.to}`} x={itemCenter(s.to).x} y={itemCenter(s.to).y} at={s.pick} />
      ))}

      <FloatingChip
        icon={<Link2 size={24} strokeWidth={2.2} />}
        style={{ left: 80, top: 1240, opacity: chip, translate: `0px ${(1 - chip) * 16}px` }}
      >
        Her dilin kendi adresi: /en · /de · /ru
      </FloatingChip>

      <SlideChrome index={2} total={TOTAL} swipeHint={false} />

      {SWITCHES.flatMap((s) => [
        <Sfx key={`sfx-open-${s.to}`} name="tap" at={s.open} volume={0.25} />,
        <Sfx key={`sfx-pick-${s.to}`} name="tap" at={s.pick} volume={0.25} />,
      ])}
      <Audio name="Fon müziği" src={staticFile("audio/klinara-calm.wav")} volume={fadeOut} />
    </AbsoluteFill>
  );
}
