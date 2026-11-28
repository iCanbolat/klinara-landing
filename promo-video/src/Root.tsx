import { Composition, Folder } from "remotion";

import { KlinaraPromo } from "./KlinaraPromo";
import { AiAssistantScene } from "./scenes/AiAssistantScene";
import { AppsScene } from "./scenes/AppsScene";
import { BookingScene } from "./scenes/BookingScene";
import { BrandScene } from "./scenes/BrandScene";
import { CalendarScene } from "./scenes/CalendarScene";
import { ConsentScene } from "./scenes/ConsentScene";
import { EndScene } from "./scenes/EndScene";
import { PainScene } from "./scenes/PainScene";
import { WhatsAppScene } from "./scenes/WhatsAppScene";
import { CAROUSEL_VIDEO_FRAMES, CarouselVideo } from "./social/telefon-maliyeti/CarouselVideo";
import {
  Slide1Cover,
  Slide2Chain,
  Slide3WrongMoment,
  Slide4AfterHours,
  Slide5Math,
  Slide6NoShow,
  Slide8Relief,
  Slide9Cta,
} from "./social/telefon-maliyeti/slides";
import { LANGUAGE_VIDEO_FRAMES, LanguageVideo } from "./social/cok-dilli/LanguageVideo";
import { CHANGE_VIDEO_FRAMES, ChangeVideo } from "./social/randevu-degistir/ChangeVideo";
import { LIVE_VIDEO_FRAMES, LiveVideo } from "./social/canli-takvim/LiveVideo";
import {
  Takvim1Cover,
  Takvim2Problem,
  Takvim3Screens,
  Takvim5Sources,
  Takvim6Search,
  Takvim7Conflict,
  Takvim8Cta,
} from "./social/canli-takvim/slides";
import {
  Degistir1Cover,
  Degistir2Patient,
  Degistir3Button,
  Degistir5NewTime,
  Degistir6Cancel,
  Degistir7Window,
  Degistir8Cta,
} from "./social/randevu-degistir/slides";
import {
  Dil1Cover,
  Dil3Scope,
  Dil4Translations,
  Dil5Stale,
  Dil6OnlineConsent,
  Dil7Tablet,
  Dil8Cta,
} from "./social/cok-dilli/slides";

/** Durağan carousel slaytları; still'ler son karede alınır (`scripts/carousel.mjs`). */
const SLIDE_FRAMES = 45;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="KlinaraPromo" component={KlinaraPromo} width={1080} height={1350} fps={30} durationInFrames={1209} />
      <Folder name="Sahneler">
        <Composition id="Sorun" component={PainScene} width={1080} height={1350} fps={30} durationInFrames={150} />
        <Composition id="Marka" component={BrandScene} width={1080} height={1350} fps={30} durationInFrames={75} />
        <Composition id="OnlineRandevu" component={BookingScene} width={1080} height={1350} fps={30} durationInFrames={195} />
        <Composition id="Takvim" component={CalendarScene} width={1080} height={1350} fps={30} durationInFrames={135} />
        <Composition id="WhatsApp" component={WhatsAppScene} width={1080} height={1350} fps={30} durationInFrames={165} />
        <Composition id="Onam" component={ConsentScene} width={1080} height={1350} fps={30} durationInFrames={165} />
        <Composition id="AiAsistan" component={AiAssistantScene} width={1080} height={1350} fps={30} durationInFrames={165} />
        <Composition id="Uygulamalar" component={AppsScene} width={1080} height={1350} fps={30} durationInFrames={120} />
        <Composition id="Kapanis" component={EndScene} width={1080} height={1350} fps={30} durationInFrames={135} />
      </Folder>
      <Folder name="Instagram-TelefonMaliyeti">
        <Composition id="Slayt01" component={Slide1Cover} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Slayt02" component={Slide2Chain} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Slayt03" component={Slide3WrongMoment} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Slayt04" component={Slide4AfterHours} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Slayt05" component={Slide5Math} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Slayt06" component={Slide6NoShow} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Slayt07" component={CarouselVideo} width={1080} height={1350} fps={30} durationInFrames={CAROUSEL_VIDEO_FRAMES} />
        <Composition id="Slayt08" component={Slide8Relief} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Slayt09" component={Slide9Cta} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
      </Folder>
      <Folder name="Instagram-CokDilli">
        <Composition id="Dil01" component={Dil1Cover} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Dil02" component={LanguageVideo} width={1080} height={1350} fps={30} durationInFrames={LANGUAGE_VIDEO_FRAMES} />
        <Composition id="Dil03" component={Dil3Scope} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Dil04" component={Dil4Translations} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Dil05" component={Dil5Stale} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Dil06" component={Dil6OnlineConsent} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Dil07" component={Dil7Tablet} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Dil08" component={Dil8Cta} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
      </Folder>
      <Folder name="Instagram-RandevuDegistir">
        <Composition id="Degistir01" component={Degistir1Cover} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Degistir02" component={Degistir2Patient} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Degistir03" component={Degistir3Button} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Degistir04" component={ChangeVideo} width={1080} height={1350} fps={30} durationInFrames={CHANGE_VIDEO_FRAMES} />
        <Composition id="Degistir05" component={Degistir5NewTime} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Degistir06" component={Degistir6Cancel} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Degistir07" component={Degistir7Window} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Degistir08" component={Degistir8Cta} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
      </Folder>
      <Folder name="Instagram-CanliTakvim">
        <Composition id="Takvim01" component={Takvim1Cover} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Takvim02" component={Takvim2Problem} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Takvim03" component={Takvim3Screens} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Takvim04" component={LiveVideo} width={1080} height={1350} fps={30} durationInFrames={LIVE_VIDEO_FRAMES} />
        <Composition id="Takvim05" component={Takvim5Sources} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Takvim06" component={Takvim6Search} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Takvim07" component={Takvim7Conflict} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
        <Composition id="Takvim08" component={Takvim8Cta} width={1080} height={1350} fps={30} durationInFrames={SLIDE_FRAMES} />
      </Folder>
    </>
  );
};
