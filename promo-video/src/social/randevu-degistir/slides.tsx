import {
  ArrowUpRight,
  Bell,
  Bookmark,
  CalendarCheck,
  CalendarX,
  Globe,
  History,
  KeyRound,
  Link2,
  Phone,
  Send,
  UserRound,
} from "lucide-react";
import { AbsoluteFill } from "remotion";

import { PhoneFrame } from "../../components/devices";
import { Accent, Logo, SceneShell } from "../../components/scene";
import { Badge, Button, Card } from "../../components/ui";
import { patient, site } from "../../data";
import { color, sans, serif, shadow } from "../../theme";
import { Callout, FlowStep, Tag } from "../cok-dilli/slides";
import { SlideChrome } from "../telefon-maliyeti/SlideChrome";
import {
  appt,
  ChatHeader,
  CREATED_BUTTONS,
  CreatedMessage,
  DayPill,
  Message,
  RESCHEDULED_BUTTONS,
  RescheduledMessage,
  SelfServicePage,
} from "./screens";

/**
 * "Gelemeyecek hasta aramaz; sadece gelmez" Instagram carousel'i (1080×1350).
 * 1–2 sorun, 3 değiştir düğmesi (oluşturma mesajında; hatırlatmada değil),
 * 4 video, 5 yeni saat mesajı, 6 iptal, 7 son 24 saat sınırı, 8 kapanış.
 * Sınır ayarı panelde yok; varsayılan 24 saat anlatılır.
 */
export const TOTAL = 8;

function Chrome({ index, swipeHint }: { index: number; swipeHint?: boolean }) {
  return <SlideChrome index={index} total={TOTAL} swipeHint={swipeHint} />;
}

/* 1 — Kapak */
const DAY_ROWS = [
  { time: "14:00", name: "Can Öztürk", service: "Muayene ve Kontrol", badge: <Badge tone="solid" size={24}>Geldi</Badge> },
  { time: "15:00", name: patient.name, service: appt.service, badge: <Badge tone="danger" size={24}>Gelmedi</Badge>, miss: true },
  { time: "16:00", name: "Elif Kaya", service: "Kompozit Dolgu", badge: <Badge tone="sage" size={24}>Planlandı</Badge> },
  { time: "17:00", name: "Mert Aksoy", service: "Diş Beyazlatma", badge: <Badge tone="sage" size={24}>Planlandı</Badge> },
];

export function Degistir1Cover() {
  return (
    <SceneShell panelTop={600}>
      <div style={{ position: "absolute", left: 80, right: 80, top: 120 }}>
        <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: "0.12em", color: color.sageDeep, marginBottom: 26 }}>
          RANDEVU DEĞİŞİKLİĞİ
        </div>
        <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 100, lineHeight: 1.04, letterSpacing: "-0.025em" }}>
          Gelemeyecek hasta
          <br />
          aramaz.
          <br />
          <Accent>Sadece gelmez.</Accent>
        </div>
      </div>

      <Card style={{ position: "absolute", left: 110, right: 110, top: 660, padding: "10px 30px", boxShadow: shadow.card }}>
        {DAY_ROWS.map(({ time, name, service, badge, miss }, i) => (
          <div
            key={time}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 22,
              height: 128,
              margin: miss ? "0 -18px" : 0,
              padding: miss ? "0 18px" : 0,
              borderRadius: 18,
              border: miss ? `2px dashed ${color.danger}` : "2px solid transparent",
              backgroundColor: miss ? color.dangerSoft : "transparent",
              borderTop: !miss && i > 0 && !DAY_ROWS[i - 1].miss ? `1.5px solid ${color.line}` : undefined,
            }}
          >
            <span style={{ width: 90, fontSize: 30, fontWeight: 700, color: miss ? color.danger : color.muted }}>{time}</span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: "block", fontSize: 31, fontWeight: 700 }}>{name}</span>
              <span style={{ display: "block", marginTop: 4, fontSize: 23, color: miss ? color.danger : color.muted }}>
                {miss ? "Haber vermedi · koltuk 45 dk boş" : service}
              </span>
            </span>
            {badge}
          </div>
        ))}
      </Card>
      <Chrome index={1} />
    </SceneShell>
  );
}

/* 2 — Hastanın gözünden */
const THOUGHTS = [
  { text: "Mesai saatinde arayamadım.", left: 230, right: 220 },
  { text: "Akşam aklıma geldi, klinik kapalıydı.", left: 150, right: 120 },
  { text: "Telefonda bekletilmek istemedim.", left: 230, right: 150 },
  { text: "Hangi saatler boş, bilmiyordum.", left: 150, right: 200 },
];

export function Degistir2Patient() {
  return (
    <SceneShell
      title={
        <>
          Hastanın gözünden:
          <br />
          <Accent>“Sonra ararım.”</Accent>
        </>
      }
      subtitle="Ve çoğu zaman aramaz."
      panelTop={460}
    >
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 520,
          width: 104,
          height: 104,
          borderRadius: 99,
          backgroundColor: color.raised,
          boxShadow: shadow.soft,
          color: color.sageDeep,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <UserRound size={52} strokeWidth={2} />
      </div>
      {THOUGHTS.map(({ text, left, right }, i) => (
        <div
          key={text}
          style={{
            position: "absolute",
            left,
            right,
            top: 540 + i * 136,
            padding: "24px 30px",
            borderRadius: 30,
            borderTopLeftRadius: i === 0 ? 8 : 30,
            backgroundColor: color.raised,
            boxShadow: shadow.card,
            fontSize: 32,
            fontWeight: 600,
            rotate: `${i % 2 === 0 ? -1 : 1}deg`,
          }}
        >
          {text}
        </div>
      ))}
      <div style={{ position: "absolute", left: 96, right: 96, top: 1110, fontFamily: serif, fontStyle: "italic", fontSize: 40, color: color.accent }}>
        Değiştirmek, gelmemekten zor olmamalı.
      </div>
      <Chrome index={2} />
    </SceneShell>
  );
}

/* 3 — İlk mesajdaki düğme */
export function Degistir3Button() {
  return (
    <SceneShell
      title={
        <>
          Değiştir düğmesi
          <br />
          <Accent>ilk mesajda.</Accent>
        </>
      }
      subtitle="Randevu oluşunca WhatsApp'tan gider."
      panelTop={460}
    >
      <PhoneFrame width={470} style={{ left: 96, top: 500 }} screenColor={color.chat}>
        <div style={{ position: "absolute", inset: 0, fontFamily: sans, color: color.ink }}>
          <ChatHeader />
          <DayPill top={160}>Bugün</DayPill>
          <Message top={204} time="11:42" buttons={CREATED_BUTTONS} highlight={0}>
            <CreatedMessage />
          </Message>
        </div>
      </PhoneFrame>

      <Tag icon={<Send size={24} strokeWidth={2.2} />} style={{ left: 612, top: 530 }}>
        WhatsApp
      </Tag>
      <Callout icon={<CalendarCheck size={28} strokeWidth={2.2} />} style={{ left: 612, right: 72, top: 640 }}>
        Online ya da telefonla alınan randevuda
      </Callout>
      <Callout icon={<KeyRound size={28} strokeWidth={2.2} />} style={{ left: 612, right: 72, top: 820 }}>
        Uygulama yok, şifre yok
      </Callout>
      <Callout icon={<Link2 size={28} strokeWidth={2.2} />} style={{ left: 612, right: 72, top: 960 }}>
        Bağlantı yalnız o randevuyu açar
      </Callout>
      <Chrome index={3} swipeHint={false} />
    </SceneShell>
  );
}

/* 5 — Yeni saat mesajı */
export function Degistir5NewTime() {
  return (
    <SceneShell
      title={
        <>
          Yeni saat
          <br />
          <Accent>WhatsApp'tan gider.</Accent>
        </>
      }
      subtitle="Hasta yeni saati tek dokunuşla onaylar."
      panelTop={460}
    >
      <PhoneFrame width={470} style={{ left: 514, top: 500 }} screenColor={color.chat}>
        <div style={{ position: "absolute", inset: 0, fontFamily: sans, color: color.ink }}>
          <ChatHeader />
          <DayPill top={160}>Bugün</DayPill>
          <Message top={204} time="18:06" buttons={RESCHEDULED_BUTTONS}>
            <RescheduledMessage />
          </Message>
        </div>
      </PhoneFrame>

      <Callout icon={<CalendarCheck size={28} strokeWidth={2.2} />} style={{ left: 96, width: 380, top: 560 }}>
        Hatırlatmalar yeni saate göre yeniden kurulur
      </Callout>
      <Callout icon={<History size={28} strokeWidth={2.2} />} style={{ left: 96, width: 380, top: 780 }}>
        Aynı kayıt taşınır; geçmişi kaybolmaz
      </Callout>
      <Callout icon={<Bell size={28} strokeWidth={2.2} />} style={{ left: 96, width: 380, top: 1000 }}>
        Ekip panelde bildirim görür
      </Callout>
      <Chrome index={5} swipeHint={false} />
    </SceneShell>
  );
}

/* 6 — İptal: saat boşa gitmez */
export function Degistir6Cancel() {
  return (
    <SceneShell
      title={
        <>
          Gelemeyecekse iptal eder,
          <br />
          <Accent>saat boşa gitmez.</Accent>
        </>
      }
      subtitle="WhatsApp'tan ya da randevu sayfasından."
      panelTop={460}
    >
      <FlowStep icon={<CalendarX size={28} strokeWidth={2.2} />} title="Hasta gelemeyeceğini bildirir" top={510}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <Badge tone="neutral" size={22}>
            WhatsApp: İptal etmek istiyorum
          </Badge>
          <Badge tone="neutral" size={22}>
            Sayfadan: Randevuyu iptal et
          </Badge>
        </div>
      </FlowStep>

      <FlowStep icon={<CalendarCheck size={28} strokeWidth={2.2} />} title="Takvim anında güncellenir" top={730}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 25 }}>
          <span style={{ color: color.muted, textDecoration: "line-through" }}>
            {appt.old.short} · {patient.name}
          </span>
          <Badge tone="muted" size={20}>
            İptal edildi
          </Badge>
        </div>
      </FlowStep>

      <FlowStep icon={<Globe size={28} strokeWidth={2.2} />} title="Saat yeniden online randevuda" top={950} last>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {["14:30", "15:00", "16:00"].map((time) => (
            <span
              key={time}
              style={{
                padding: "8px 18px",
                borderRadius: 12,
                border: `2px solid ${time === "15:00" ? color.sageDeep : color.line}`,
                backgroundColor: time === "15:00" ? color.sageSoft : color.raised,
                fontSize: 22,
                fontWeight: 700,
                color: time === "15:00" ? color.sageDeep : color.ink,
              }}
            >
              {time}
            </span>
          ))}
          <span style={{ marginLeft: 6, fontSize: 22, color: color.muted }}>Per 5 Kas</span>
        </div>
      </FlowStep>

      <div style={{ position: "absolute", left: 96, right: 96, top: 1150, fontFamily: serif, fontStyle: "italic", fontSize: 36, color: color.accent }}>
        En az bir gün önceden; doldurmaya vakit kalır.
      </div>
      <Chrome index={6} swipeHint={false} />
    </SceneShell>
  );
}

/* 7 — Son 24 saat kliniğe kalır */
export function Degistir7Window() {
  return (
    <SceneShell
      title={
        <>
          Son dakika
          <br />
          <Accent>kliniğe kalır.</Accent>
        </>
      }
      subtitle="Son 24 saatte hasta sizi arar."
      panelTop={460}
    >
      <PhoneFrame width={470} style={{ left: 96, top: 500 }}>
        <SelfServicePage when="04 Kasım 2026 Çarşamba 10:00" closed />
      </PhoneFrame>

      <Callout icon={<CalendarX size={28} strokeWidth={2.2} />} style={{ left: 612, right: 72, top: 560 }}>
        24 saatten az kalınca sayfa değişikliğe kapanır
      </Callout>
      <Callout icon={<Phone size={28} strokeWidth={2.2} />} style={{ left: 612, right: 72, top: 800 }}>
        Kliniğin numarası sayfada hazır
      </Callout>
      <Callout icon={<Send size={28} strokeWidth={2.2} />} style={{ left: 612, right: 72, top: 1000 }}>
        WhatsApp'taki iptal de aynı kurala uyar
      </Callout>
      <Chrome index={7} swipeHint={false} />
    </SceneShell>
  );
}

/* 8 — Kapanış */
export function Degistir8Cta() {
  return (
    <AbsoluteFill style={{ backgroundColor: color.surface, fontFamily: sans, color: color.ink, alignItems: "center" }}>
      <div
        style={{
          position: "absolute",
          left: 540 - 620,
          top: 700 - 620,
          width: 1240,
          height: 1240,
          borderRadius: 999,
          background: `radial-gradient(circle, ${color.sageSoft} 0%, ${color.sageSoft} 42%, rgba(234,240,231,0) 70%)`,
        }}
      />
      <div style={{ position: "absolute", top: 220 }}>
        <Logo size={96} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 400,
          textAlign: "center",
          fontFamily: serif,
          fontWeight: 600,
          fontSize: 88,
          lineHeight: 1.08,
          letterSpacing: "-0.025em",
        }}
      >
        Değiştirmek,
        <br />
        <Accent>gelmemekten kolay.</Accent>
      </div>
      <div
        style={{
          position: "absolute",
          top: 630,
          left: 110,
          right: 110,
          textAlign: "center",
          fontSize: 38,
          lineHeight: 1.35,
          fontWeight: 500,
          color: color.muted,
        }}
      >
        Kurulumu biz yapıyoruz;
        <br />
        siz hastalarınıza odaklanın.
      </div>
      <div style={{ position: "absolute", top: 800, display: "flex", gap: 22 }}>
        <Badge tone="neutral" size={30} icon={<Bookmark size={30} strokeWidth={2.2} />}>
          Kaydet
        </Badge>
        <Badge tone="neutral" size={30} icon={<Send size={30} strokeWidth={2.2} />}>
          Paylaş
        </Badge>
      </div>
      <div style={{ position: "absolute", top: 930 }}>
        <Button size={36} style={{ padding: "26px 46px", borderRadius: 22 }}>
          Demo için profildeki bağlantı
          <ArrowUpRight size={36} strokeWidth={2.4} />
        </Button>
      </div>
      <div style={{ position: "absolute", top: 1076, fontSize: 32, fontWeight: 600, color: color.sageDeep }}>{site.domain}</div>
      <Chrome index={8} />
    </AbsoluteFill>
  );
}
