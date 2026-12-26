import type { Metadata } from "next";
import { Check } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { routes } from "@/config/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { buttonBase, buttonStyles } from "@/components/ui/ButtonLink";
import { mbosFaq, mbosFeatures, mbosPlans, mbosUrls, planItemStatus } from "@/content/mbos";

export const metadata: Metadata = buildMetadata({
  title: "Manifest Business OS — Müşteri, satış ve AI asistan tek yerde",
  description:
    "Müşteri takibi, AI satış asistanı, teklif ve sipariş tek uygulamada. Muhasebe programınızı bırakmadan. Basic, Standart ve Premium paketler; ücretsiz demo ve deneme.",
  path: routes.mbos,
});

/** Paket kartlarından teklif formuna: hangi paketin sorulduğu formda kaynak olarak görünür. */
const quoteHref = (code: string) => `${routes.contact}?kaynak=${encodeURIComponent(`mbos-paket:${code}`)}#teklif-formu`;

export default function MbosPage() {
  return (
    <>
      <PageHero
        eyebrow="Manifest Business OS"
        eyebrowLang="en"
        title={<>Müşteriniz yazar, sistem cevaplar.<br className="hidden sm:block" /> Siz onaylarsınız.</>}
        description="Müşteri takibi, katalog bilgisiyle cevap veren AI satış asistanı, teklif ve sipariş tek uygulamada. Muhasebe programınızı bırakmadan."
        crumbs={[{ label: "Manifest Business OS", href: routes.mbos }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={mbosUrls.demo} className={`${buttonBase} ${buttonStyles.primary}`}>Ücretsiz Demo Deneyin</a>
          <a href={mbosUrls.register} className={`${buttonBase} ${buttonStyles["ghost-light"]}`}>14 gün ücretsiz hesap açın</a>
          <a href={mbosUrls.login} className={`${buttonBase} text-white/70 hover:text-white`}>Giriş yap</a>
        </div>
        <p className="mt-5 text-sm text-white/50">Demo için kayıt gerekmez · Size özel örnek şirket · Kart bilgisi istenmez</p>
        <p className="mt-2 text-sm"><a href={mbosUrls.app} className="text-white/70 underline underline-offset-4 hover:text-white">📱 Android ve iPhone uygulamasını indirin</a></p>
      </PageHero>

      <section className="border-b border-line bg-paper py-14 lg:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow text-electric-600">Ücretsiz demo</p>
            <h2 className="mt-3 text-2xl font-semibold text-ink sm:text-3xl">Kayıt olmadan, gerçek uygulamayı hemen kullanın</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-text">Butona bastığınızda size özel, örnek verilerle dolu bir yapı malzemeleri şirketi açılır ve doğrudan giriş yaparsınız. Müşteri ekleyin, teklif hazırlayın, siparişe çevirin, AI asistana fiyat sorun.</p>
          </div>
          <div className="rounded-2xl border border-line bg-mist p-6">
            <ul className="space-y-3 text-[15px] text-ink">
              {["Demo e-posta ve şifreniz ekranda gösterilir; başka cihazdan da girebilirsiniz", "Demonuzu yalnızca siz görürsünüz; gerçek müşteri verisiyle karışmaz", "E-posta, WhatsApp, bildirim veya ödeme gönderilmez", "24 saat sonra tüm verileriyle otomatik silinir"].map((x) => (
                <li key={x} className="flex gap-3"><span className="mt-0.5 text-electric-600">✓</span><span>{x}</span></li>
              ))}
            </ul>
            <a href={mbosUrls.demo} className={`${buttonBase} ${buttonStyles.primary} mt-6 w-full`}>Ücretsiz Demo Deneyin</a>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Ne işe yarar" title="Günlük satış işinin tamamı tek ekranda" description="Ekibiniz farklı tablolar, mesaj grupları ve defterler arasında kaybolmaz; kim, neyi, ne zaman yapacak hep görünür." />
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {mbosFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 0.05} className="bg-paper p-7">
                <h3 className="text-lg font-semibold text-ink">{f.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-text">{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading eyebrow="Muhasebe" title="Muhasebe programınızı bırakmıyorsunuz" />
          <Reveal>
            <p className="text-lg leading-relaxed text-slate-text">
              Satış, müşteri, teklif ve sipariş Manifest Business OS&apos;ta; resmi fatura, e-Fatura/e-Arşiv ve muhasebe kayıtlarınız
              kullandığınız programda ve mali müşavirinizde devam eder. Mali müşavirinizin işleyişi değişmez.
            </p>
            <p className="mt-4 text-[15px] text-slate-text">Paraşüt entegrasyonu hazırlanıyor (Premium paket); Logo İşbaşı ve Mikro planlanıyor.</p>
          </Reveal>
        </div>
      </section>

      <section id="paketler" className="bg-paper py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Paketler" title="İşletmenize uygun paketi seçin" description="Fiyatlar kullanıcı sayınıza, modüllere ve kurulum ihtiyacınıza göre belirlenir; size özel teklif için bizimle iletişime geçin." align="center" />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {mbosPlans.map((p) => (
              <Reveal key={p.code} className={`relative flex flex-col rounded-2xl border p-7 ${p.highlight ? "border-electric-500 shadow-[0_30px_60px_-30px_rgba(47,107,255,0.45)]" : "border-line"}`}>
                {p.highlight && <span className="absolute -top-3 left-7 rounded-full bg-electric-500 px-3 py-1 text-xs font-medium text-white">En çok tercih edilen</span>}
                <h3 className="text-xl font-semibold text-ink">MBOS {p.name}</h3>
                <p className="mt-1 text-sm text-slate-text">{p.tagline}</p>
                <p className="mt-6 text-lg font-semibold text-ink">Fiyat için bizimle iletişime geçin</p>
                <ul className="mt-6 flex-1 space-y-2.5 text-[15px] text-ink">
                  {p.includesPrevious && <li className="flex gap-2 font-medium"><Check className="mt-1 size-4 shrink-0 text-electric-600" />{p.includesPrevious}&apos;teki her şey</li>}
                  {p.items.map((it) => (
                    <li key={it.text} className="flex gap-2">
                      <Check className={`mt-1 size-4 shrink-0 ${it.status ? "text-slate-text/50" : "text-electric-600"}`} />
                      <span>{it.text}{it.status && <span className="ml-2 inline-block rounded-full bg-mist px-2 py-0.5 text-xs text-slate-text">{planItemStatus[it.status]}</span>}</span>
                    </li>
                  ))}
                  <li className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-electric-600" />{p.users} kullanıcı</li>
                </ul>
                <a href={quoteHref(p.code)} className={`${buttonBase} mt-8 w-full ${p.highlight ? buttonStyles.primary : buttonStyles["ghost-dark"]}`}>Teklif isteyin</a>
                <a href={mbosUrls.demo} className="mt-3 text-center text-sm text-slate-text underline underline-offset-4 hover:text-ink">Önce ücretsiz demoyu deneyin</a>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-slate-text">&quot;Hazırlanıyor&quot; işaretli özellikler henüz canlı değildir; hazır olduklarında bu sayfada duyurulur. WhatsApp bağlantısı Meta onayıyla kurulumda yapılır.</p>
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Nasıl başlarım" title="Beş adımda kullanmaya başlayın" align="center" />
          <ol className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {["İşletmenizi kaydedin", "Hesabınız onaylanır (genellikle aynı gün)", "Ürünlerinizi ve ekibinizi ekleyin", "Sohbeti web sitenize ekleyin", "Paketiniz için teklif alın"].map((s, i) => (
              <li key={s} className="rounded-2xl border border-line bg-paper p-5"><span className="grid size-8 place-items-center rounded-full bg-electric-500 text-sm font-semibold text-white">{i + 1}</span><p className="mt-3 text-[15px] font-medium text-ink">{s}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper py-20 lg:py-28">
        <div className="container-x max-w-3xl">
          <SectionHeading eyebrow="Sık sorulan sorular" title="Merak edilenler" align="center" />
          <div className="mt-12 divide-y divide-line rounded-2xl border border-line">
            {mbosFaq.map((f) => (
              <details key={f.q} className="group p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-medium text-ink">{f.q}<span className="text-electric-600 transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-text">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Kendi verilerinizle görmek ister misiniz?" text="30 dakikalık birebir tanıtımda kendi ürünlerinizle AI asistanı, teklif ve sipariş akışını birlikte deneyelim." button="Birebir tanıtım isteyin" source="mbos-demo" />
    </>
  );
}
