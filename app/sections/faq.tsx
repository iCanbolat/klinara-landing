import { useId, useState } from "react";
import { Plus } from "lucide-react";

import { site } from "~/config/site";
import { cn } from "~/lib/cn";

export const faqs = [
  {
    q: "Klinara hangi işletmeler için uygun?",
    a: "Öncelikle güzellik merkezleri ve estetik merkezler için: cilt bakımı, lazer epilasyon, kaş ve kirpik, bölgesel incelme gibi seans bazlı hizmetler. Kuaför, tırnak ve kaş-kirpik stüdyoları gibi randevuyla çalışan diğer salonlar da aynı sistemi kullanabilir. Tek uzmanlı stüdyodan çok şubeli zincirlere kadar aynı sistem kullanılır.",
  },
  {
    q: "WhatsApp hatırlatmaları nasıl çalışıyor?",
    a: "Merkezinizin WhatsApp Business numarasını WhatsApp Business Platform üzerinden bağlarsınız. Onay, hatırlatma ve iptal mesajları Meta onaylı şablonlarla gider; danışan hatırlatmadaki butonla randevuyu onaylar ya da iptal eder. Kampanya, doğum günü ve yeniden davet mesajları yalnız izin veren danışanlara gönderilir; danışan mesajdaki butonla bu izni istediği an geri alabilir.",
  },
  {
    q: "AI asistanı ne yapar?",
    a: "Danışan WhatsApp'tan ya da Instagram DM'den yazdığında hizmetleriniz, şubeleriniz ve sizin yazdığınız yönergelerle soruyu yanıtlar; takvimdeki boş saatleri önerir ve danışan onaylayınca randevuyu açar. Fiyat ya da kampanya bilgisini yönergelere yazarsanız onu da paylaşır; yazmadığınız bilgiyi uydurmaz, ekibe bırakır. Randevuya dönmeyen sohbetler aranacaklar listesine düşer.",
  },
  {
    q: "Instagram DM'den randevu alınabilir mi?",
    a: "Evet. Merkezinizin Instagram hesabını kurulumda birlikte bağlarız; tüm şubeler aynı hesabı kullanır. Otomatik modda asistan boş saati önerir, ad soyad ve telefonu alıp randevuyu sohbet içinde açar. Taslak modunda ekibin onayladığı yanıtla online randevu bağlantınızı paylaşır. Onay ve hatırlatma mesajları danışana WhatsApp'tan gider.",
  },
  {
    q: "Asistan danışana ekipten habersiz mi yazar?",
    a: "Siz seçersiniz. Taslak modunda asistan yanıtı hazırlar, ekip kontrol edip gönderir; otomatik modda kendisi yanıtlar. Mod, WhatsApp ve Instagram için ayrı seçilir. Konuşmayı istediğiniz an devralabilirsiniz. Aylık cevap üretme kotası iki kanalda ortaktır ve plana göre değişir; kota dolunca asistan o ay cevap üretmeyi durdurur, size bildirim gelir ve ek cevap paketiyle devam edebilirsiniz.",
  },
  {
    q: "KVKK ve onam süreci nasıl yönetiliyor?",
    a: "Aydınlatma metni sürümlü tutulur ve hangi danışanın hangi sürümü onayladığı kayıt altındadır. Hizmete özel işlem onamları merkezde tablette imzalanır, imzalı PDF danışan kartına eklenir. Metinlerin içeriği merkezinize aittir; hukuk danışmanınızla gözden geçirmenizi öneririz.",
  },
  {
    q: "Online randevu sayfası kendi alan adımızla çalışır mı?",
    a: "Evet. Sayfanız merkeziniz.klinara.app adresinde hazır gelir. İsterseniz randevu.merkeziniz.com gibi kendi alan adınızı bağlarsınız: alan adı sağlayıcınızda tek bir CNAME kaydı açmanız yeterli, HTTPS sertifikası otomatik kurulur.",
  },
  {
    q: "Randevu sayfası başka dillerde de yayınlanabilir mi?",
    a: "Evet. Sayfa Türkçenin yanında İngilizce, Almanca ve Rusça açılabilir; danışan dili sayfanın üstünden seçer. Düğmeler ve adımlar hazır çevrili gelir. Hizmet adlarını, SSS'yi ve sayfa yazılarını web panelindeki Çeviriler ekranından siz çevirirsiniz; çevrilmemiş metin Türkçe görünür.",
  },
  {
    q: "Mobil uygulama var mı?",
    a: "Ekibiniz için iOS ve Android uygulaması var: takvim, danışan kartı, WhatsApp konuşmaları ve asistan taslakları, paketler ve raporlar. Web paneli aynı verilerle çalışır.",
  },
  {
    q: "Ekipte kim neyi görebilir?",
    a: "Dört hazır rol var: işletme sahibi, şube yöneticisi, resepsiyon ve uygulayıcı. Uygulayıcı varsayılan olarak yalnız kendi randevularını görür, şube yöneticisi kendi şubesiyle sınırlıdır.",
  },
  {
    q: "Giriş güvenliği nasıl sağlanıyor?",
    a: "Parola yerine passkey ile Face ID ya da parmak iziyle giriş yapılabilir. İki adımlı doğrulama ve telefon numarası doğrulaması da desteklenir.",
  },
];

function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 py-5 text-left text-[17px] font-semibold"
        >
          {q}
          <Plus
            className={cn("size-5 shrink-0 text-accent transition-transform duration-300 ease-brand", open && "rotate-45")}
            strokeWidth={1.75}
            aria-hidden
          />
        </button>
      </h3>
      <div
        id={id}
        role="region"
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-brand",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="max-w-[62ch] pb-6 text-muted">{a}</p>
        </div>
      </div>
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="sss" className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-20 lg:px-8">
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-serif text-4xl font-semibold leading-[1.1] tracking-[-0.02em] md:text-5xl">Sık sorulanlar</h2>
          <p className="mt-5 text-lg text-muted">
            Aklınıza takılan başka bir şey varsa{" "}
            <a href={`mailto:${site.contactEmail}`} className="font-medium text-accent underline underline-offset-4">
              {site.contactEmail}
            </a>{" "}
            adresine yazın.
          </p>
        </div>
        <div className="reveal border-t border-line">
          {faqs.map((item, i) => (
            <Item key={item.q} q={item.q} a={item.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
