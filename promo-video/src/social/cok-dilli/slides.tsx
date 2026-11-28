import type { CSSProperties, ReactNode } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Globe,
  Languages,
  PenLine,
  ShieldCheck,
  Sparkles,
  Unlink,
} from "lucide-react";
import { AbsoluteFill } from "remotion";

import { PhoneFrame, TabletFrame, WebsiteFrame } from "../../components/devices";
import { Accent, Logo, SceneShell } from "../../components/scene";
import { Badge, Button, Card, Checkbox, FloatingChip } from "../../components/ui";
import { clinic, patient, site } from "../../data";
import { color, sans, serif, shadow } from "../../theme";
import { IconDot } from "../telefon-maliyeti/slides";
import { SlideChrome } from "../telefon-maliyeti/SlideChrome";
import { Flag, LOCALES, UI, type Locale } from "./locale";

/**
 * "Randevu sayfanız artık hastanın dilinde" Instagram carousel'i (1080×1350).
 * 1 kapak, 2 video (aynı sayfa dört dilde), 3–5 içerik çevirisi ve güvenceleri,
 * 6–7 onam (online ve tablette), 8 kapanış. WhatsApp mesajları Türkçe kaldığı
 * ve yabancı numara desteklenmediği için "yabancı hasta" ya da hatırlatma dili
 * vaadi yok; çeviriler elle girilir.
 */
export const TOTAL = 8;

function Chrome({ index, swipeHint }: { index: number; swipeHint?: boolean }) {
  return <SlideChrome index={index} total={TOTAL} swipeHint={swipeHint} />;
}

/** Cihazın yanında duran açıklama kartı (tedavi planı setindekiyle aynı). */
export function Callout({ icon, children, style }: { icon: ReactNode; children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "20px 24px",
        borderRadius: 24,
        backgroundColor: color.raised,
        boxShadow: shadow.card,
        fontSize: 28,
        lineHeight: 1.3,
        fontWeight: 600,
        ...style,
      }}
    >
      <IconDot size={56}>{icon}</IconDot>
      <span>{children}</span>
    </div>
  );
}

/** Koyu hap etiketi: ekranın nerede olduğunu söyler. */
export function Tag({ icon, children, style }: { icon: ReactNode; children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 20px",
        borderRadius: 99,
        backgroundColor: color.ink,
        color: "#fff",
        fontSize: 26,
        fontWeight: 700,
        ...style,
      }}
    >
      {icon}
      {children}
    </div>
  );
}

/** Web-booking dil seçicisinin düğmesi: bayrak + kod + ok. */
export function SwitcherPill({ locale, scale = 1 }: { locale: Locale; scale?: number }) {
  return (
    <span
      style={{
        height: 44 * scale,
        padding: `0 ${14 * scale}px`,
        borderRadius: 99,
        border: `1.5px solid ${color.line}`,
        backgroundColor: color.raised,
        display: "inline-flex",
        alignItems: "center",
        gap: 10 * scale,
        fontSize: 18 * scale,
        fontWeight: 600,
        whiteSpace: "nowrap",
      }}
    >
      <Flag locale={locale} width={28 * scale} />
      {locale.toUpperCase()}
      <svg width={14 * scale} height={14 * scale} viewBox="0 0 24 24" fill="none" stroke={color.muted} strokeWidth={2.4}>
        <path d="m6 9 6 6 6-6" />
      </svg>
    </span>
  );
}

/* 1 — Kapak */
export function Dil1Cover() {
  return (
    <SceneShell panelTop={560}>
      <div style={{ position: "absolute", left: 80, right: 80, top: 120 }}>
        <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: "0.12em", color: color.sageDeep, marginBottom: 26 }}>
          YENİ · ÇOK DİLLİ RANDEVU
        </div>
        <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 100, lineHeight: 1.04, letterSpacing: "-0.025em" }}>
          Randevu sayfanız,
          <br />
          <Accent>hastanın dilinde.</Accent>
        </div>
        <div style={{ marginTop: 26, fontSize: 38, lineHeight: 1.3, fontWeight: 500, color: color.muted }}>
          Türkçe, İngilizce, Almanca ve Rusça.
        </div>
      </div>

      <Card style={{ position: "absolute", left: 120, right: 120, top: 630, padding: "12px 34px", boxShadow: shadow.card }}>
        {LOCALES.map((locale, i) => (
          <div
            key={locale}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 26,
              height: 126,
              borderTop: i === 0 ? "none" : `1.5px solid ${color.line}`,
            }}
          >
            <Flag locale={locale} width={66} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 34, fontWeight: 700 }}>{UI[locale].native}</div>
              <div style={{ marginTop: 4, fontSize: 22, color: color.muted, whiteSpace: "nowrap" }}>
                {clinic.domain}
                <span style={{ color: color.sageDeep, fontWeight: 700 }}>{UI[locale].path}</span>
              </div>
            </div>
            <Button size={26}>{UI[locale].book}</Button>
          </div>
        ))}
      </Card>
      <Chrome index={1} />
    </SceneShell>
  );
}

/* 3 — Neler çevrilir */
function ScopeCard({
  icon,
  title,
  note,
  items,
  left,
}: {
  icon: ReactNode;
  title: string;
  note: string;
  items: string[];
  left: number;
}) {
  return (
    <Card style={{ position: "absolute", left, top: 510, width: 432, height: 470, padding: "28px 30px", boxShadow: shadow.card }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <IconDot size={56}>{icon}</IconDot>
        <div>
          <div style={{ fontSize: 32, fontWeight: 700 }}>{title}</div>
          <div style={{ marginTop: 2, fontSize: 22, color: color.muted }}>{note}</div>
        </div>
      </div>
      {items.map((item) => (
        <div
          key={item}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginTop: 20,
            paddingTop: 20,
            borderTop: `1.5px solid ${color.line}`,
            fontSize: 28,
            lineHeight: 1.25,
            fontWeight: 500,
          }}
        >
          <CheckCircle2 size={28} strokeWidth={2.2} color={color.sageDeep} style={{ flexShrink: 0 }} />
          {item}
        </div>
      ))}
    </Card>
  );
}

export function Dil3Scope() {
  return (
    <SceneShell
      title={
        <>
          Yalnız düğmeler değil,
          <br />
          <Accent>içeriğiniz de.</Accent>
        </>
      }
      subtitle="Hizmet adından onam metnine kadar."
      panelTop={460}
    >
      <ScopeCard
        icon={<Sparkles size={28} strokeWidth={2.2} />}
        title="Hazır gelir"
        note="Klinara arayüzü"
        items={["Adımlar ve düğmeler", "Uyarı mesajları", "Tarih ve saat biçimi", "Dil seçici"]}
        left={96}
      />
      <ScopeCard
        icon={<PenLine size={28} strokeWidth={2.2} />}
        title="Siz çevirirsiniz"
        note="Kliniğinizin metinleri"
        items={["Hizmet ve kategoriler", "Şubeler ve hekimler", "Sayfa içeriği ve SSS", "Onam metinleri"]}
        left={552}
      />
      <div
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          top: 1010,
          padding: "28px 34px",
          borderRadius: 26,
          backgroundColor: color.sageDeep,
          color: "#fff",
          fontSize: 34,
          lineHeight: 1.3,
          fontWeight: 600,
        }}
      >
        Otomatik çeviri yok;
        <br />
        hasta <span style={{ fontFamily: serif, fontStyle: "italic", fontSize: 40 }}>sizin onayladığınız metni</span> okur.
      </div>
      <Chrome index={3} />
    </SceneShell>
  );
}

/* 4 — Çeviriler ekranı (web paneli) */
const ROWS = [
  { context: "Hizmet adı", source: "Muayene ve Kontrol", text: "Examination & Check-up" },
  { context: "Hizmet adı", source: "Diş Taşı Temizliği", text: "Teeth Cleaning" },
  { context: "Diş Beyazlatma · açıklama", source: "Ofis tipi beyazlatma, iki seansta tamamlanır.", text: "" },
] as const;

const GROUPS = [
  { label: "Hizmetler", missing: 1 },
  { label: "Kategoriler", missing: 0 },
  { label: "Şubeler", missing: 0 },
  { label: "Hekimler", missing: 0 },
  { label: "Sayfa içeriği", missing: 2 },
  { label: "Arama motoru", missing: 0 },
  { label: "Onam metinleri", missing: 0 },
] as const;

export function Dil4Translations() {
  return (
    <SceneShell
      title={
        <>
          Çevirileri
          <br />
          <Accent>tek ekrandan girin.</Accent>
        </>
      }
      subtitle="Solda Türkçe metin, sağda karşılığı."
      panelTop={460}
    >
      <WebsiteFrame
        width={984}
        height={790}
        style={{ left: 48, top: 500 }}
        url={
          <span>
            yonetim.klinara.app/<span style={{ color: color.ink, fontWeight: 600 }}>ceviriler</span>
          </span>
        }
      >
        <div style={{ position: "absolute", inset: 0, padding: "26px 30px" }}>
          <div style={{ display: "flex", gap: 30 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 32, fontWeight: 700 }}>Çeviriler</div>
              <div style={{ marginTop: 6, fontSize: 18, lineHeight: 1.4, color: color.muted }}>
                Çevrilmemiş metin ziyaretçiye Türkçe gösterilir.
              </div>

              <div style={{ marginTop: 22, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", gap: 4, padding: 4, borderRadius: 12, backgroundColor: color.fill }}>
                  {["İngilizce", "Almanca", "Rusça"].map((tab, i) => (
                    <span
                      key={tab}
                      style={{
                        padding: "8px 18px",
                        borderRadius: 9,
                        fontSize: 18,
                        fontWeight: 600,
                        backgroundColor: i === 0 ? color.raised : "transparent",
                        color: i === 0 ? color.ink : color.muted,
                        boxShadow: i === 0 ? "0 1px 3px rgba(46,53,50,0.12)" : "none",
                      }}
                    >
                      {tab}
                    </span>
                  ))}
                </div>
                <span style={{ fontSize: 18, color: color.muted }}>21/24 çevrildi</span>
              </div>

              <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 12, fontSize: 18, fontWeight: 500 }}>
                <span style={{ position: "relative", width: 44, height: 26, borderRadius: 99, backgroundColor: color.line }}>
                  <span style={{ position: "absolute", left: 3, top: 3, width: 20, height: 20, borderRadius: 99, backgroundColor: "#fff" }} />
                </span>
                Yalnız çevrilmemişler
              </div>

              <Card style={{ marginTop: 20, padding: "20px 22px 6px", borderRadius: 18 }}>
                <div style={{ fontSize: 21, fontWeight: 700 }}>Hizmetler</div>
                {ROWS.map((row, i) => (
                  <div
                    key={row.source}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 18,
                      padding: "16px 0",
                      borderTop: i === 0 ? "none" : `1.5px solid ${color.fill}`,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 14, color: color.muted }}>{row.context}</div>
                      <div style={{ marginTop: 4, fontSize: 18, lineHeight: 1.35 }}>{row.source}</div>
                    </div>
                    <div>
                      <div
                        style={{
                          minHeight: row.text === "" ? 64 : 44,
                          padding: "10px 14px",
                          boxSizing: "border-box",
                          borderRadius: 10,
                          border: `1.5px solid ${row.text === "" ? color.sageDeep : color.line}`,
                          boxShadow: row.text === "" ? `0 0 0 3px ${color.sageSoft}` : "none",
                          backgroundColor: color.raised,
                          fontSize: 18,
                          color: row.text === "" ? color.muted : color.ink,
                        }}
                      >
                        {row.text === "" ? "Karşılığını yazın" : row.text}
                      </div>
                      {row.text === "" ? (
                        <div style={{ marginTop: 6, fontSize: 14, fontWeight: 600, color: color.warning }}>Çevrilmedi</div>
                      ) : null}
                    </div>
                  </div>
                ))}
              </Card>

              <div
                style={{
                  marginTop: 22,
                  paddingTop: 16,
                  borderTop: `1.5px solid ${color.line}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  gap: 16,
                }}
              >
                <span style={{ fontSize: 16, color: color.muted }}>1 kaydedilmemiş değişiklik</span>
                <Button size={18}>Çevirileri kaydet</Button>
              </div>
            </div>

            <div style={{ width: 200, flexShrink: 0, paddingTop: 128 }}>
              <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.1em", color: color.muted, marginBottom: 10 }}>BÖLÜMLER</div>
              <div style={{ borderLeft: `1.5px solid ${color.line}` }}>
                {GROUPS.map(({ label, missing }, i) => (
                  <div
                    key={label}
                    style={{
                      marginLeft: -1.5,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "8px 4px 8px 14px",
                      borderLeft: `3px solid ${i === 0 ? color.sageDeep : "transparent"}`,
                      fontSize: 17,
                      fontWeight: i === 0 ? 700 : 500,
                      color: i === 0 ? color.ink : color.muted,
                    }}
                  >
                    {label}
                    {missing === 0 ? (
                      <CheckCircle2 size={17} strokeWidth={2.4} color={color.sage} />
                    ) : (
                      <span
                        style={{
                          minWidth: 24,
                          textAlign: "center",
                          padding: "1px 7px",
                          borderRadius: 99,
                          backgroundColor: color.fill,
                          fontSize: 14,
                          fontWeight: 600,
                          color: color.ink,
                        }}
                      >
                        {missing}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </WebsiteFrame>
      {/* Kaydırma ipucu tarayıcının alt kenarına biniyor. */}
      <Chrome index={4} swipeHint={false} />
    </SceneShell>
  );
}

/* 5 — Eski çeviri düşer */
export function FlowStep({
  icon,
  tone = "sage",
  title,
  children,
  top,
  last = false,
}: {
  icon: ReactNode;
  tone?: "sage" | "warning";
  title: string;
  children: ReactNode;
  top: number;
  last?: boolean;
}) {
  return (
    <>
      {last ? null : (
        <span
          style={{
            position: "absolute",
            left: 96 + 34 + 28,
            top: top + 100,
            height: 120,
            borderLeft: `3px dashed ${color.line}`,
          }}
        />
      )}
      <Card
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          top,
          padding: "26px 30px",
          boxShadow: shadow.card,
          display: "flex",
          gap: 22,
        }}
      >
        <IconDot tone={tone} size={56}>
          {icon}
        </IconDot>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.25 }}>{title}</div>
          <div style={{ marginTop: 12 }}>{children}</div>
        </div>
      </Card>
    </>
  );
}

export function Dil5Stale() {
  return (
    <SceneShell
      title={
        <>
          Eski çeviri
          <br />
          <Accent>hastaya gitmez.</Accent>
        </>
      }
      subtitle="Türkçe değişince çevirisi kendiliğinden düşer."
      panelTop={460}
    >
      <FlowStep icon={<PenLine size={28} strokeWidth={2.2} />} title="Türkçe metni güncellediniz" top={510}>
        <span style={{ fontSize: 27, lineHeight: 1.4 }}>
          Ofis tipi beyazlatma,{" "}
          <span style={{ textDecoration: "line-through", color: color.danger, opacity: 0.75 }}>tek seansta</span>{" "}
          <span style={{ backgroundColor: color.sageSoft, color: color.sageDeep, fontWeight: 700, padding: "0 6px", borderRadius: 6 }}>
            iki seansta
          </span>{" "}
          tamamlanır.
        </span>
      </FlowStep>

      <FlowStep icon={<Unlink size={28} strokeWidth={2.2} />} tone="warning" title="Eski İngilizce karşılık düştü" top={730}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Flag locale="en" width={36} />
          <span style={{ fontSize: 26, color: color.muted, textDecoration: "line-through" }}>
            In-office whitening, done in a single session.
          </span>
        </div>
      </FlowStep>

      <FlowStep icon={<Globe size={28} strokeWidth={2.2} />} title="Yenisini girene kadar Türkçesi görünür" top={950} last>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 25, color: color.muted }}>
          <Badge tone="warning" size={22}>
            Çevrilmedi
          </Badge>
          Çeviriler ekranında sizi bekler.
        </div>
      </FlowStep>

      <div style={{ position: "absolute", left: 96, right: 96, top: 1140, fontFamily: serif, fontStyle: "italic", fontSize: 38, color: color.accent }}>
        Hasta eskimiş bilgiyi hiçbir dilde okumaz.
      </div>
      <Chrome index={5} />
    </SceneShell>
  );
}

/* 6 — Online randevuda onam */
const KVKK_EN =
  "Personal Data Protection (KVKK) Information Notice\n\nAs the data controller, Nişantaşı Diş Kliniği processes your name, phone number and appointment details to create and manage your appointment and to send you reminders.";
const KVKK_TR =
  "KVKK Aydınlatma Metni\n\nVeri sorumlusu sıfatıyla Nişantaşı Diş Kliniği; adınızı, telefon numaranızı ve randevu bilgilerinizi randevunuzu oluşturmak, yönetmek ve size hatırlatma göndermek amacıyla işler.";

function ConsentPanel({ text, height }: { text: string; height: number }) {
  return (
    <div
      style={{
        position: "relative",
        height,
        overflow: "hidden",
        borderRadius: 14,
        border: `1.5px solid ${color.line}`,
        backgroundColor: color.surface,
        padding: "14px 16px",
        fontSize: 15.5,
        lineHeight: 1.5,
        whiteSpace: "pre-wrap",
        color: color.ink,
      }}
    >
      {text}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 40,
          background: `linear-gradient(rgba(250,248,245,0), ${color.surface})`,
        }}
      />
    </div>
  );
}

const SMALL_CAPS: CSSProperties = { fontSize: 11.5, fontWeight: 600, letterSpacing: "0.08em", color: color.muted };

export function Dil6OnlineConsent() {
  return (
    <SceneShell
      title={
        <>
          Onam metni de
          <br />
          <Accent>hastanın dilinde.</Accent>
        </>
      }
      subtitle="Bağlayıcı Türkçe aslı hemen altında."
      panelTop={460}
    >
      <PhoneFrame width={470} style={{ left: 96, top: 500 }}>
        <div style={{ position: "absolute", inset: 0, fontFamily: sans, color: color.ink }}>
          <div
            style={{
              position: "absolute",
              top: 66,
              left: 20,
              right: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: 12,
              borderBottom: `1.5px solid ${color.line}`,
            }}
          >
            <span style={{ fontSize: 18, fontWeight: 700 }}>{clinic.name}</span>
            <SwitcherPill locale="en" scale={0.8} />
          </div>
          <div style={{ position: "absolute", top: 136, left: 20, right: 20 }}>
            <div style={{ fontSize: 14, color: color.muted }}>Step 5 of 7</div>
            <div style={{ marginTop: 4, fontSize: 22, fontWeight: 700, lineHeight: 1.25 }}>Privacy notice and explicit consent</div>
            <div style={{ marginTop: 14 }}>
              <ConsentPanel text={KVKK_EN} height={176} />
            </div>
            <div style={{ marginTop: 10, fontSize: 13, lineHeight: 1.4, color: color.muted }}>
              This translation is provided for your information. In case of any discrepancy, the Turkish text prevails.
            </div>
            <div style={{ ...SMALL_CAPS, marginTop: 16 }}>TURKISH ORIGINAL (LEGALLY BINDING)</div>
            <div style={{ marginTop: 8 }}>
              <ConsentPanel text={KVKK_TR} height={128} />
            </div>
            <div style={{ ...SMALL_CAPS, marginTop: 10 }}>TEXT VERSION 3</div>
            <div
              style={{
                marginTop: 14,
                display: "flex",
                gap: 12,
                padding: "14px 14px",
                borderRadius: 14,
                border: `1.5px solid ${color.sageDeep}`,
                backgroundColor: color.sageSoft,
              }}
            >
              <Checkbox checked={1} size={24} />
              <span style={{ fontSize: 14.5, lineHeight: 1.45 }}>
                I have read the privacy notice above and give my explicit consent to the processing of my personal data.
              </span>
            </div>
          </div>
        </div>
      </PhoneFrame>

      <Tag icon={<Globe size={26} strokeWidth={2.2} />} style={{ left: 612, top: 530 }}>
        Online randevu
      </Tag>
      <Callout icon={<Languages size={28} strokeWidth={2.2} />} style={{ left: 612, right: 72, top: 640 }}>
        Çeviri Türkçe aslının yanında; yerine değil
      </Callout>
      <Callout icon={<ShieldCheck size={28} strokeWidth={2.2} />} style={{ left: 612, right: 72, top: 840 }}>
        Hastanın gördüğü çeviri onam kaydına yazılır
      </Callout>
      <Callout icon={<Globe size={28} strokeWidth={2.2} />} style={{ left: 612, right: 72, top: 1040 }}>
        Kendi dilinde yoksa İngilizcesi gösterilir
      </Callout>
      <Chrome index={6} swipeHint={false} />
    </SceneShell>
  );
}

/* 7 — Klinikte tablette onam */
const SIGNATURE =
  "M24 112 C 40 58, 70 52, 78 96 C 84 132, 104 134, 116 92 C 126 58, 146 62, 146 100 C 146 128, 168 124, 180 96 C 192 70, 210 72, 214 100 C 218 126, 240 120, 252 94 C 262 74, 280 78, 292 98 C 300 110, 312 104, 326 86";

const BODY_DE = [
  { text: "1. Beschreibung des Eingriffs", strong: true },
  {
    text: "Bei der Wurzelbehandlung wird entzündetes oder infiziertes Gewebe im Zahninneren entfernt; die Wurzelkanäle werden gereinigt, desinfiziert und gefüllt.",
  },
  { text: "2. Mögliche Risiken", strong: true, gap: true },
  { text: "Vorübergehende Empfindlichkeit, Schmerzen oder Schwellung nach der Behandlung." },
];

function FieldLabel({ children, top, right }: { children: ReactNode; top: number; right?: ReactNode }) {
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 590,
        width: 340,
        display: "flex",
        justifyContent: "space-between",
        fontSize: 14,
        fontWeight: 700,
        letterSpacing: "0.08em",
        color: color.muted,
      }}
    >
      <span>{children}</span>
      {right}
    </div>
  );
}

export function Dil7Tablet() {
  return (
    <SceneShell
      title={
        <>
          Klinikte tablette,
          <br />
          <Accent>hasta dilini seçer.</Accent>
        </>
      }
      subtitle="Hasta adımları da seçtiği dilde."
      panelTop={460}
    >
      <TabletFrame width={1000} height={672} style={{ left: 40, top: 500 }}>
        <div style={{ position: "absolute", inset: 0, fontFamily: sans, color: color.ink }}>
          <div style={{ position: "absolute", top: 26, left: 34, right: 34, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 16, color: color.muted }}>Dokument 1 von 1</span>
            <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 15, color: color.muted }}>Sprache</span>
              <span style={{ display: "flex", gap: 3, padding: 3, borderRadius: 12, border: `1.5px solid ${color.line}`, backgroundColor: color.raised }}>
                {(["tr", "en", "de"] as Locale[]).map((l) => (
                  <span
                    key={l}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "6px 14px",
                      borderRadius: 9,
                      fontSize: 16,
                      fontWeight: 600,
                      backgroundColor: l === "de" ? color.sage : "transparent",
                      color: l === "de" ? "#fff" : color.ink,
                    }}
                  >
                    {UI[l].native}
                  </span>
                ))}
              </span>
            </span>
          </div>

          <div style={{ position: "absolute", top: 72, left: 34, fontFamily: serif, fontSize: 30, fontWeight: 600 }}>
            Wurzelbehandlung: Aufklärung und Einwilligung
          </div>
          <div style={{ position: "absolute", top: 114, left: 34, fontSize: 15, color: color.muted }}>
            Kanal Tedavisi Bilgilendirilmiş Onam Formu · Version 1
          </div>

          <div
            style={{
              position: "absolute",
              top: 152,
              left: 34,
              width: 528,
              height: 456,
              overflow: "hidden",
              borderRadius: 16,
              border: `1.5px solid ${color.line}`,
              backgroundColor: color.raised,
              padding: "18px 20px",
              boxSizing: "border-box",
            }}
          >
            {BODY_DE.map(({ text, strong, gap }) => (
              <div key={text} style={{ marginTop: gap ? 12 : 0, fontSize: 16.5, lineHeight: 1.55, fontWeight: strong ? 700 : 400 }}>
                {text}
              </div>
            ))}
            <div style={{ marginTop: 18, paddingTop: 14, borderTop: `1.5px solid ${color.line}`, fontSize: 14, lineHeight: 1.45, color: color.muted }}>
              Diese Übersetzung dient Ihrer Information. Bei Abweichungen ist der türkische Text maßgeblich.
            </div>
            <div style={{ marginTop: 14, fontSize: 12.5, fontWeight: 700, letterSpacing: "0.08em", color: color.muted }}>
              TÜRKISCHES ORIGINAL (RECHTSVERBINDLICH)
            </div>
            <div style={{ marginTop: 8, fontSize: 16.5, lineHeight: 1.55 }}>
              <div style={{ fontWeight: 700 }}>1. İşlemin tanımı</div>
              Kanal tedavisi, dişin iç kısmındaki iltihaplı ya da enfekte dokunun temizlenmesi, kök kanallarının şekillendirilip
              dezenfekte edilmesi ve doldurulması işlemidir.
            </div>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 56,
                background: "linear-gradient(rgba(255,255,255,0), #fff)",
              }}
            />
          </div>

          <FieldLabel top={152}>UNTERZEICHNET VON</FieldLabel>
          <div
            style={{
              position: "absolute",
              top: 178,
              left: 590,
              display: "flex",
              gap: 3,
              padding: 3,
              borderRadius: 12,
              border: `1.5px solid ${color.line}`,
              backgroundColor: color.raised,
            }}
          >
            {["Mir selbst", "Elternteil / Vormund"].map((v, i) => (
              <span
                key={v}
                style={{
                  padding: "7px 14px",
                  borderRadius: 9,
                  fontSize: 15,
                  fontWeight: 600,
                  backgroundColor: i === 0 ? color.sage : "transparent",
                  color: i === 0 ? "#fff" : color.ink,
                }}
              >
                {v}
              </span>
            ))}
          </div>

          <FieldLabel top={246}>VOR- UND NACHNAME</FieldLabel>
          <div
            style={{
              position: "absolute",
              top: 272,
              left: 590,
              width: 340,
              height: 50,
              boxSizing: "border-box",
              borderRadius: 12,
              border: `1.5px solid ${color.line}`,
              backgroundColor: color.raised,
              display: "flex",
              alignItems: "center",
              padding: "0 16px",
              fontSize: 18,
            }}
          >
            {patient.name}
          </div>

          <FieldLabel top={344} right={<span style={{ letterSpacing: 0, fontWeight: 500 }}>Löschen</span>}>
            UNTERSCHRIFT
          </FieldLabel>
          <div
            style={{
              position: "absolute",
              top: 370,
              left: 590,
              width: 340,
              height: 164,
              borderRadius: 16,
              border: `2px dashed ${color.line}`,
              backgroundColor: color.raised,
            }}
          >
            <svg width={340} height={164} viewBox="0 0 348 170" style={{ position: "absolute", inset: -2 }}>
              <path d={SIGNATURE} fill="none" stroke={color.ink} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <Button size={18} style={{ position: "absolute", top: 556, left: 590, width: 340, boxSizing: "border-box" }}>
            Bestätigen und unterschreiben
          </Button>
        </div>
      </TabletFrame>

      <FloatingChip icon={<FileText size={26} strokeWidth={2.2} />} style={{ left: 96, top: 1198 }}>
        İmzalı PDF: Türkçe aslı + “Çeviri” bölümü
      </FloatingChip>
      <Chrome index={7} swipeHint={false} />
    </SceneShell>
  );
}

/* 8 — Kapanış */
export function Dil8Cta() {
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
        Bir sayfa,
        <br />
        <Accent>dört dil.</Accent>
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
        Dilleri açın, çevirileri girin.
        <br />
        Kurulumu biz yapıyoruz.
      </div>
      <div style={{ position: "absolute", top: 800, display: "flex", gap: 16 }}>
        {LOCALES.map((locale) => (
          <Badge key={locale} tone="neutral" size={26} icon={<Flag locale={locale} width={34} />}>
            {UI[locale].native}
          </Badge>
        ))}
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
