import type { ReactNode } from "react";
import { CalendarCheck, CheckCheck, ChevronLeft, Clock, Moon, Sparkles } from "lucide-react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";

import { progress, tween } from "../anim";
import { PhoneFrame } from "../components/devices";
import { SceneShell } from "../components/scene";
import { Badge, FloatingChip, Sfx, Tap } from "../components/ui";
import { aiChat, booking, clinic, doctor } from "../data";
import { color, sans, shadow } from "../theme";

const PHONE = { x: 440, y: 440, w: 560 };
const SX = PHONE.x + PHONE.w * 0.024;
const SY = PHONE.y + PHONE.w * 0.024;

/** Sohbet içi konumlar (ekran koordinatı, kaydırma öncesi). */
const Y = { question: 228, answer: 376, chips: 588, reply: 728, created: 812 } as const;
const CHIP_H = 56;
const T = {
  question: 12,
  typingFrom: 30,
  answer: 54,
  chips: 68,
  tap: 100,
  reply: 108,
  scroll: 114,
  created: 128,
  card: 134,
} as const;

/** Sohbet balonu: sol (merkez) ya da sağ (danışan), belirirken hafifçe büyür. */
function Bubble({
  at,
  side,
  top,
  width,
  children,
}: {
  at: number;
  side: "in" | "out";
  top: number;
  width?: number;
  children: ReactNode;
}) {
  const frame = useCurrentFrame();
  const p = progress(frame, at, 12);
  return (
    <div
      style={{
        position: "absolute",
        top,
        ...(side === "in" ? { left: 18 } : { right: 18 }),
        width,
        maxWidth: 440,
        padding: "14px 18px 10px",
        borderRadius: 22,
        borderTopLeftRadius: side === "in" ? 6 : 22,
        borderTopRightRadius: side === "out" ? 6 : 22,
        backgroundColor: side === "in" ? color.raised : "#DCE8D3",
        boxShadow: "0 1px 1px rgba(0,0,0,0.06)",
        fontSize: 21,
        lineHeight: 1.42,
        opacity: p,
        scale: `${0.92 + p * 0.08}`,
        transformOrigin: side === "in" ? "top left" : "top right",
      }}
    >
      {children}
    </div>
  );
}

function Time({ value, read }: { value: string; read?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 4, fontSize: 15, color: color.muted, marginTop: 2 }}>
      {value}
      {read ? <CheckCheck size={18} color={color.sageDeep} strokeWidth={2.4} /> : null}
    </div>
  );
}

/** "Yazıyor" balonu: üç nokta sırayla zıplar. */
function Typing({ from, to, top }: { from: number; to: number; top: number }) {
  const frame = useCurrentFrame();
  const visible = interpolate(frame, [from, from + 6, to - 4, to], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 18,
        display: "flex",
        gap: 8,
        padding: "18px 22px",
        borderRadius: 22,
        borderTopLeftRadius: 6,
        backgroundColor: color.raised,
        opacity: visible,
      }}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            width: 11,
            height: 11,
            borderRadius: 99,
            backgroundColor: color.muted,
            translate: `0px ${Math.min(0, Math.sin((frame - i * 4) / 3)) * 6}px`,
          }}
        />
      ))}
    </div>
  );
}

export function AiAssistantScene() {
  const frame = useCurrentFrame();
  const scroll = tween(frame, T.scroll, 16, 0, -200);
  const picked = progress(frame, T.tap, 8);

  return (
    <SceneShell
      title={
        <>
          Gece gelen soruya
          <br />
          da cevap.
        </>
      }
      subtitle="WhatsApp asistanı soruyu randevuya çevirir."
    >
      <PhoneFrame width={PHONE.w} style={{ left: PHONE.x, top: PHONE.y }} screenColor={color.chat} time="23:15">
        <div style={{ position: "absolute", inset: 0, fontFamily: sans, color: color.ink, overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, translate: `0px ${scroll}px` }}>
            <div
              style={{
                position: "absolute",
                top: 182,
                left: "50%",
                translate: "-50% 0px",
                padding: "6px 16px",
                borderRadius: 10,
                backgroundColor: "rgba(255,255,255,0.8)",
                fontSize: 16,
                color: color.muted,
              }}
            >
              Bugün
            </div>

            <Bubble at={T.question} side="out" top={Y.question} width={380}>
              {aiChat.question}
              <Time value={aiChat.askedAt} read />
            </Bubble>

            <Typing from={T.typingFrom} to={T.answer} top={Y.answer} />

            <Bubble at={T.answer} side="in" top={Y.answer} width={440}>
              <Badge tone="sage" size={15} icon={<Sparkles size={15} strokeWidth={2.4} />} style={{ marginBottom: 8 }}>
                AI asistan
              </Badge>
              <div>{aiChat.answer}</div>
              <Time value={aiChat.askedAt} />
            </Bubble>

            {aiChat.slots.map((slot, i) => {
              const on = i === aiChat.picked ? picked : 0;
              const enter = progress(frame, T.chips + i * 6, 12);
              return (
                <div
                  key={slot}
                  style={{
                    position: "absolute",
                    top: Y.chips + i * (CHIP_H + 8),
                    left: 18,
                    width: 440,
                    height: CHIP_H,
                    borderRadius: 16,
                    backgroundColor: on > 0.5 ? color.sageSoft : color.raised,
                    border: `1.5px solid ${on > 0.5 ? color.sageDeep : "transparent"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    fontSize: 21,
                    fontWeight: 600,
                    color: color.sageDeep,
                    opacity: enter,
                    translate: `0px ${(1 - enter) * 12}px`,
                    scale: i === aiChat.picked && frame >= T.tap - 2 && frame < T.tap + 6 ? "0.97" : "1",
                  }}
                >
                  <Clock size={22} strokeWidth={2.2} />
                  {slot}
                </div>
              );
            })}

            <Bubble at={T.reply} side="out" top={Y.reply}>
              {aiChat.slots[aiChat.picked]}
              <Time value="23:15" read />
            </Bubble>

            <Bubble at={T.created} side="in" top={Y.created} width={440}>
              <Badge tone="sage" size={15} icon={<Sparkles size={15} strokeWidth={2.4} />} style={{ marginBottom: 8 }}>
                AI asistan
              </Badge>
              <div>
                Randevunuz oluşturuldu: {aiChat.slots[aiChat.picked]}, {booking.service}. Sizi {clinic.branch} şubemizde
                bekliyoruz.
              </div>
              <Time value="23:15" />
            </Bubble>
          </div>

          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 160,
              backgroundColor: color.surface,
              borderBottom: `1.5px solid ${color.line}`,
            }}
          >
            <div style={{ position: "absolute", top: 86, left: 16, right: 20, display: "flex", alignItems: "center", gap: 12 }}>
              <ChevronLeft size={36} strokeWidth={2.2} color={color.sageDeep} />
              <span
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 99,
                  backgroundColor: color.raised,
                  border: `1.5px solid ${color.line}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Img src={staticFile("brand/mark-light.png")} style={{ width: 34, height: 34 }} />
              </span>
              <span>
                <span style={{ display: "block", fontSize: 23, fontWeight: 700 }}>{clinic.name}</span>
                <span style={{ display: "block", fontSize: 16, color: color.muted }}>İşletme hesabı</span>
              </span>
            </div>
          </div>
        </div>
      </PhoneFrame>

      <Tap x={SX + 18 + 220} y={SY + Y.chips + aiChat.picked * (CHIP_H + 8) + CHIP_H / 2} at={T.tap} />
      <Sfx name="tap" at={T.tap} />
      <Sfx name="chime" at={T.card} volume={0.3} />

      <FloatingChip
        icon={<Moon size={26} strokeWidth={2.2} />}
        style={{
          left: 40,
          top: 520,
          opacity: progress(frame, T.question + 6, 12),
          translate: `0px ${(1 - progress(frame, T.question + 6, 16)) * 30}px`,
        }}
      >
        Mesai dışı · {aiChat.askedAt}
      </FloatingChip>

      <div
        style={{
          position: "absolute",
          left: 40,
          top: 980,
          width: 380,
          padding: "22px 24px",
          borderRadius: 24,
          backgroundColor: color.raised,
          boxShadow: shadow.card,
          fontFamily: sans,
          opacity: progress(frame, T.card, 14),
          translate: `0px ${(1 - progress(frame, T.card, 18)) * 30}px`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 17, fontWeight: 700, letterSpacing: "0.08em", color: color.sageDeep }}>
          <CalendarCheck size={20} strokeWidth={2.4} />
          RANDEVU OLUŞTURULDU
        </div>
        <div style={{ fontSize: 26, fontWeight: 700, marginTop: 10 }}>{aiChat.lead}</div>
        <div style={{ fontSize: 20, color: color.muted, marginTop: 2 }}>{aiChat.slots[aiChat.picked]}</div>
        <div style={{ fontSize: 20, color: color.muted }}>
          {booking.service} · {doctor.name}
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          <Badge tone="sage" size={17}>
            Planlandı
          </Badge>
          <Badge tone="muted" size={17} icon={<Sparkles size={16} strokeWidth={2.4} />}>
            AI asistan
          </Badge>
        </div>
      </div>
    </SceneShell>
  );
}
