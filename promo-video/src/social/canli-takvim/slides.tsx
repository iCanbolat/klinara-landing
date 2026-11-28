import type { ReactNode } from "react";
import {
  ArrowUpRight,
  CalendarClock,
  CalendarX,
  CheckCheck,
  CircleAlert,
  DoorOpen,
  Globe,
  MessageCircle,
  Moon,
  Phone,
  Search,
  Smartphone,
  TabletSmartphone,
  UserRound,
  UsersRound,
} from "lucide-react";
import { AbsoluteFill } from "remotion";

import { AndroidFrame, PhoneFrame, WebsiteFrame } from "../../components/devices";
import { Accent, Logo, SceneShell } from "../../components/scene";
import { Badge, Button, Card } from "../../components/ui";
import { doctor, patient, site } from "../../data";
import { color, sans, serif, shadow } from "../../theme";
import { Callout, Tag } from "../cok-dilli/slides";
import { IconDot } from "../telefon-maliyeti/slides";
import { SlideChrome } from "../telefon-maliyeti/SlideChrome";
import { DAY, type Entry, MobileAgenda, MobileSearch, Scaled, WebDay, WebBlock, webColWidth, zeynep } from "./screens";

/**
 * "Tek takvim, tüm ekip" Instagram carousel'i (1080×1350). 1–2 sorun,
 * 3 üç ekran, 4 video (canlı yenileme), 5 değişikliğin kaynakları, 6 arama,
 * 7 çakışma koruması, 8 kapanış. Push bildirimi vaat edilmez: sunucu
 * kurulumu doğrulanmadı; anlatılan, açık ekranların soketle tazelenmesi.
 */
export const TOTAL = 8;

function Chrome({ index, swipeHint }: { index: number; swipeHint?: boolean }) {
  return <SlideChrome index={index} total={TOTAL} swipeHint={swipeHint} />;
}

const byStart = (a: Entry, b: Entry) => a.start.localeCompare(b.start);

/* 1 — Kapak */
function ChatLine({ out, time, children }: { out?: boolean; time: string; children: ReactNode }) {
  return (
    <div style={{ display: "flex", justifyContent: out ? "flex-end" : "flex-start" }}>
      <div
        style={{
          maxWidth: 560,
          padding: "16px 22px 10px",
          borderRadius: 26,
          borderTopRightRadius: out ? 8 : 26,
          borderTopLeftRadius: out ? 26 : 8,
          backgroundColor: out ? "#DCE8D3" : color.raised,
          border: out ? "none" : `1.5px solid ${color.line}`,
          fontSize: 29,
          lineHeight: 1.35,
        }}
      >
        {children}
        <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 6, fontSize: 18, color: color.muted, marginTop: 2 }}>
          {time}
          {out ? <CheckCheck size={20} strokeWidth={2.4} color={color.sageDeep} /> : null}
        </div>
      </div>
    </div>
  );
}

export function Takvim1Cover() {
  return (
    <SceneShell panelTop={560}>
      <div style={{ position: "absolute", left: 80, right: 80, top: 120 }}>
        <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: "0.12em", color: color.sageDeep, marginBottom: 26 }}>
          TEK TAKVİM, TÜM EKİP
        </div>
        <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 104, lineHeight: 1.04, letterSpacing: "-0.025em" }}>
          “Yarın ilk hasta
          <br />
          <Accent>kim?”</Accent>
        </div>
      </div>

      <div style={{ position: "absolute", left: 110, right: 110, top: 650, display: "flex", alignItems: "center", gap: 16 }}>
        <span
          style={{
            width: 60,
            height: 60,
            borderRadius: 99,
            backgroundColor: color.raised,
            color: color.sageDeep,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 26,
            fontWeight: 700,
            boxShadow: shadow.soft,
          }}
        >
          M
        </span>
        <span>
          <span style={{ display: "block", fontSize: 28, fontWeight: 700 }}>Merve · Resepsiyon</span>
          <span style={{ display: "block", fontSize: 20, color: color.muted }}>Salı akşamı</span>
        </span>
      </div>
      <div style={{ position: "absolute", left: 110, right: 110, top: 750, display: "flex", flexDirection: "column", gap: 18 }}>
        <ChatLine out time="22:14">Yarın ilk hasta kim? Kanal mıydı?</ChatLine>
        <ChatLine time="22:31">Defter klinikte kaldı, sabah bakıp yazarım.</ChatLine>
        <ChatLine out time="22:32">Tamam, 8:30'da gelip bakarım.</ChatLine>
      </div>
      <Chrome index={1} />
    </SceneShell>
  );
}

/* 2 — Takvim bir masada kalınca */
const PROBLEMS = [
  { icon: <Moon size={28} strokeWidth={2.2} />, title: "Hekim programını soramadan bilmez", sub: "Akşam mesaj, sabah telefon." },
  { icon: <CalendarX size={28} strokeWidth={2.2} />, title: "Aynı saate iki hasta yazılır", sub: "Biri telefonda, biri kayıtta." },
  { icon: <DoorOpen size={28} strokeWidth={2.2} />, title: "“Hasta geldi mi?” koridorda sorulur", sub: "Hekim koltuktan kalkıp bakar." },
] as const;

export function Takvim2Problem() {
  return (
    <SceneShell
      title={
        <>
          Takvim bir masada
          <br />
          <Accent>kalınca…</Accent>
        </>
      }
      subtitle="Ekip programı birbirine sorarak öğrenir."
      panelTop={460}
    >
      <Card style={{ position: "absolute", left: 96, right: 96, top: 520, padding: "8px 36px", boxShadow: shadow.card }}>
        {PROBLEMS.map(({ icon, title, sub }, i) => (
          <div
            key={title}
            style={{ display: "flex", alignItems: "center", gap: 26, padding: "38px 0", borderTop: i === 0 ? "none" : `1.5px solid ${color.line}` }}
          >
            <IconDot tone="danger" size={64}>
              {icon}
            </IconDot>
            <div>
              <div style={{ fontSize: 33, fontWeight: 700, lineHeight: 1.25 }}>{title}</div>
              <div style={{ marginTop: 6, fontSize: 27, color: color.muted }}>{sub}</div>
            </div>
          </div>
        ))}
      </Card>
      <div style={{ position: "absolute", left: 96, right: 96, top: 1100, fontFamily: serif, fontStyle: "italic", fontSize: 38, color: color.accent }}>
        Sorun ekip değil; takvimin tek bir yerde durması.
      </div>
      <Chrome index={2} />
    </SceneShell>
  );
}

/* 3 — Üç ekran, aynı takvim */
const WEB3 = { x: 48, y: 500, w: 620, h: 540 } as const;

export function Takvim3Screens() {
  const colWidth = webColWidth(WEB3.w);
  const burak = DAY.find((e) => e.name === "Burak Demir")!;
  return (
    <SceneShell
      title={
        <>
          Tek takvim,
          <br />
          <Accent>üç ekranda.</Accent>
        </>
      }
      subtitle="Web'de, iPhone'da, Android'de aynı randevular."
      panelTop={460}
    >
      <WebsiteFrame
        width={WEB3.w}
        height={WEB3.h}
        style={{ left: WEB3.x, top: WEB3.y }}
        url={<span style={{ fontSize: 19 }}>yonetim.klinara.app/takvim</span>}
      >
        <WebDay width={WEB3.w} rows={DAY.filter((e) => e.name !== burak.name)}>
          <WebBlock entry={burak} colWidth={colWidth} glow={1} />
        </WebDay>
      </WebsiteFrame>

      <AndroidFrame width={280} style={{ left: 404, top: 770 }}>
        <Scaled width={262} height={600}>
          <MobileAgenda rows={[...DAY].sort(byStart)} chips glow={{ name: burak.name, value: 1 }} />
        </Scaled>
      </AndroidFrame>

      <PhoneFrame width={300} style={{ left: 708, top: 500 }}>
        <Scaled width={286} height={640}>
          <MobileAgenda rows={zeynep(DAY)} glow={{ name: burak.name, value: 1 }} />
        </Scaled>
      </PhoneFrame>

      <Tag icon={<UsersRound size={24} strokeWidth={2.2} />} style={{ left: 80, top: 1070 }}>
        Web · iOS · Android
      </Tag>
      <div style={{ position: "absolute", left: 84, width: 270, top: 1150, fontSize: 25, lineHeight: 1.35, fontWeight: 600, color: color.ink }}>
        Hekim telefonunda yalnız kendi randevularını görür.
      </div>
      <Chrome index={3} swipeHint={false} />
    </SceneShell>
  );
}

/* 5 — Değişiklik nereden gelirse */
const SOURCES = [
  { icon: <Globe size={28} strokeWidth={2.2} />, source: "ONLINE RANDEVU SAYFASI", event: "Can Öztürk 10:30'a randevu aldı" },
  { icon: <MessageCircle size={28} strokeWidth={2.2} />, source: "WHATSAPP", event: `${patient.name} randevusunu onayladı` },
  { icon: <CalendarClock size={28} strokeWidth={2.2} />, source: "HASTANIN RANDEVU SAYFASI", event: "Elif Kaya saatini Cuma'ya aldı" },
  { icon: <UserRound size={28} strokeWidth={2.2} />, source: "RESEPSİYON", event: "Mert Aksoy “Geldi” olarak işaretlendi" },
] as const;

export function Takvim5Sources() {
  return (
    <SceneShell
      title={
        <>
          Her değişiklik,
          <br />
          <Accent>herkesin ekranında.</Accent>
        </>
      }
      subtitle="Nereden gelirse gelsin."
      panelTop={460}
    >
      <Card style={{ position: "absolute", left: 96, right: 96, top: 510, padding: "6px 34px", boxShadow: shadow.card }}>
        {SOURCES.map(({ icon, source, event }, i) => (
          <div
            key={source}
            style={{ display: "flex", alignItems: "center", gap: 24, padding: "24px 0", borderTop: i === 0 ? "none" : `1.5px solid ${color.line}` }}
          >
            <IconDot size={60}>{icon}</IconDot>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.1em", color: color.muted }}>{source}</div>
              <div style={{ marginTop: 6, fontSize: 30, fontWeight: 600 }}>{event}</div>
            </div>
          </div>
        ))}
      </Card>
      <div
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          top: 1086,
          padding: "26px 34px",
          borderRadius: 26,
          backgroundColor: color.sageDeep,
          color: "#fff",
          fontSize: 32,
          lineHeight: 1.3,
          fontWeight: 600,
        }}
      >
        Kimse sayfayı yenilemez;
        <br />
        <span style={{ fontFamily: serif, fontStyle: "italic", fontSize: 38 }}>takvim kendini yeniler.</span>
      </div>
      <Chrome index={5} swipeHint={false} />
    </SceneShell>
  );
}

/* 6 — Arama */
const RESULTS = [
  {
    title: "5 Kasım Perşembe · 1 randevu",
    rows: [{ start: "15:00", end: "16:00", name: patient.name, service: "Kanal Tedavisi", status: "Planlandı", doctor: 0 } as Entry],
  },
  {
    title: "12 Kasım Perşembe · 1 randevu",
    rows: [{ start: "15:00", end: "16:00", name: patient.name, service: "Kanal Tedavisi", status: "Planlandı", doctor: 0 } as Entry],
  },
  {
    title: "26 Kasım Perşembe · 1 randevu",
    rows: [{ start: "10:00", end: "10:30", name: patient.name, service: "Kompozit Dolgu", status: "Planlandı", doctor: 0 } as Entry],
  },
];

export function Takvim6Search() {
  return (
    <SceneShell
      title={
        <>
          “Randevum ne zamandı?”
          <br />
          <Accent>Tek aramada.</Accent>
        </>
      }
      subtitle="Hasta telefondayken cevap ekranda."
      panelTop={460}
    >
      <PhoneFrame width={470} style={{ left: 514, top: 500 }}>
        <Scaled width={447} height={1000}>
          <MobileSearch term="sule" sections={RESULTS} />
        </Scaled>
      </PhoneFrame>

      <Callout icon={<Search size={28} strokeWidth={2.2} />} style={{ left: 96, width: 380, top: 560 }}>
        “sule” yazın, Şule'yi bulun; Türkçe karakter gerekmez
      </Callout>
      <Callout icon={<Phone size={28} strokeWidth={2.2} />} style={{ left: 96, width: 380, top: 800 }}>
        Ad ya da telefon numarasıyla
      </Callout>
      <Callout icon={<CalendarClock size={28} strokeWidth={2.2} />} style={{ left: 96, width: 380, top: 980 }}>
        Bugünden itibaren 90 gün; web'de de aynı
      </Callout>
      <Chrome index={6} swipeHint={false} />
    </SceneShell>
  );
}

/* 7 — Çakışma koruması */
export function Takvim7Conflict() {
  return (
    <SceneShell
      title={
        <>
          Aynı saate
          <br />
          <Accent>iki randevu yazılmaz.</Accent>
        </>
      }
      subtitle="Saat dolduysa uygun saatler önerilir."
      panelTop={460}
    >
      <Card style={{ position: "absolute", left: 96, right: 96, top: 510, padding: "24px 30px", boxShadow: shadow.card, display: "flex", alignItems: "center", gap: 22 }}>
        <IconDot size={60}>
          <Globe size={28} strokeWidth={2.2} />
        </IconDot>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.1em", color: color.muted }}>14:02 · ONLINE RANDEVU</div>
          <div style={{ marginTop: 6, fontSize: 30, fontWeight: 700 }}>
            {patient.name} 15:00'i aldı
          </div>
          <div style={{ marginTop: 2, fontSize: 24, color: color.muted }}>Muayene ve Kontrol · {doctor.name}</div>
        </div>
      </Card>

      <div style={{ position: "absolute", left: 130, top: 690, fontSize: 24, fontWeight: 600, color: color.muted }}>
        Aynı saniyelerde resepsiyonda:
      </div>

      <Card style={{ position: "absolute", left: 96, right: 96, top: 740, padding: "28px 30px 30px", boxShadow: shadow.card }}>
        <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.1em", color: color.muted }}>YENİ RANDEVU · MERT AKSOY · 15:00</div>
        <div
          style={{
            marginTop: 18,
            display: "flex",
            gap: 16,
            padding: "20px 22px",
            borderRadius: 18,
            backgroundColor: color.warningSoft,
            color: color.warning,
          }}
        >
          <CircleAlert size={32} strokeWidth={2.2} style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 30, fontWeight: 700 }}>Bu saat az önce doldu</div>
            <div style={{ marginTop: 6, fontSize: 25, color: color.ink }}>Aşağıdaki uygun saatlerden birini seçin:</div>
          </div>
        </div>
        <div style={{ marginTop: 22, display: "flex", gap: 14 }}>
          {["15:30", "15:45", "17:00"].map((time, i) => (
            <span
              key={time}
              style={{
                flex: 1,
                height: 64,
                borderRadius: 16,
                border: `2px solid ${i === 0 ? color.sageDeep : color.line}`,
                backgroundColor: i === 0 ? color.sageSoft : color.raised,
                color: i === 0 ? color.sageDeep : color.ink,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 27,
                fontWeight: 700,
              }}
            >
              {time}
            </span>
          ))}
        </div>
      </Card>
      <div style={{ position: "absolute", left: 96, right: 96, top: 1150, fontFamily: serif, fontStyle: "italic", fontSize: 36, color: color.accent }}>
        Çifte kayıt olmaz; ikinciye uygun saat önerilir.
      </div>
      <Chrome index={7} />
    </SceneShell>
  );
}

/* 8 — Kapanış */
export function Takvim8Cta() {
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
      <div style={{ position: "absolute", top: 210 }}>
        <Logo size={96} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 390,
          textAlign: "center",
          fontFamily: serif,
          fontWeight: 600,
          fontSize: 96,
          lineHeight: 1.06,
          letterSpacing: "-0.025em",
        }}
      >
        Tek takvim,
        <br />
        <Accent>tüm ekip.</Accent>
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
      <div style={{ position: "absolute", top: 800, display: "flex", gap: 18 }}>
        <Badge tone="neutral" size={28} icon={<Globe size={28} strokeWidth={2.2} />}>
          Web
        </Badge>
        <Badge tone="neutral" size={28} icon={<Smartphone size={28} strokeWidth={2.2} />}>
          iOS
        </Badge>
        <Badge tone="neutral" size={28} icon={<TabletSmartphone size={28} strokeWidth={2.2} />}>
          Android
        </Badge>
      </div>
      <div style={{ position: "absolute", top: 920 }}>
        <Button size={36} style={{ padding: "26px 46px", borderRadius: 22 }}>
          Demo için profildeki bağlantı
          <ArrowUpRight size={36} strokeWidth={2.4} />
        </Button>
      </div>
      <div style={{ position: "absolute", top: 1066, fontSize: 32, fontWeight: 600, color: color.sageDeep }}>{site.domain}</div>
      <Chrome index={8} />
    </AbsoluteFill>
  );
}
