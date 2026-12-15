import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { routes } from "@/config/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { buttonBase, buttonStyles } from "@/components/ui/ButtonLink";
import { mbosFaq, mbosFeatures, mbosPlans, mbosUrls } from "@/content/mbos";

export const metadata: Metadata = buildMetadata({
  title: "Manifest Business OS — Müşteri, satış ve AI asistan tek yerde",
  description:
    "Müşteri takibi, AI satış asistanı, teklif ve sipariş tek uygulamada. Muhasebe programınızı bırakmadan. Başlangıç 1.490 TL/ay, 14 gün ücretsiz deneme.",
  path: routes.mbos,
});

const tl = (n: number) => n.toLocaleString("tr-TR");

const rows: { label: string; get: (p: (typeof mbosPlans)[number]) => string | boolean }[] = [
  { label: "Kullanıcı", get: (p) => tl(p.limits.users) },
  { label: "Aktif müşteri kaydı", get: (p) => tl(p.limits.customers) },
  { label: "Ürün (fiyat + stok)", get: (p) => tl(p.limits.products) },
  { label: "AI asistan isteği / ay", get: (p) => tl(p.limits.ai) },
  { label: "CRM, satış hunisi, görevler", get: () => true },
  { label: "Teklif & sipariş (onaylı, PDF)", get: () => true },
  { label: "Web sohbet widget'ı", get: () => true },
  { label: "Lead formu / landing sayfası", get: (p) => `${tl(p.limits.forms)} / ${tl(p.limits.landing)}` },
  { label: "Otomasyon", get: (p) => tl(p.limits.automations) },
  { label: "Ekip rolleri ve yetkiler", get: () => true },
  { label: "Telefon uygulaması + bildirim", get: () => true },
  { label: "CSV dışa aktarma", get: () => true },
  { label: "PDF rapor", get: (p) => p.extras.pdf },
  { label: "AI yönetici özeti", get: (p) => p.extras.aiSummary },
  { label: "Webhook / n8n entegrasyonu", get: (p) => p.extras.webhooks },
  { label: "Destek", get: (p) => p.support },
];

function Cell({ v }: { v: string | boolean }) {
  if (v === true) return <Check className="mx-auto size-4 text-electric-600" aria-label="Var" />;
  if (v === false) return <Minus className="mx-auto size-4 text-slate-text/40" aria-label="Yok" />;
  return <span>{v}</span>;
}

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
        <p className="mt-5 text-sm text-white/50">Demo için kayıt gerekmez · Size özel örnek şirket · Kart bilgisi istenmez · KDV hariç fiyatlar</p>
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
            <p className="mt-4 text-[15px] text-slate-text">Paraşüt, Logo İşbaşı ve Mikro&apos;ya otomatik aktarım planlanıyor.</p>
          </Reveal>
        </div>
      </section>

      <section id="paketler" className="bg-paper py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Paketler" title="İşletmenize uygun paketi seçin" description="Tüm paketlerde 14 gün ücretsiz deneme. Fiyatlar aylık ve KDV hariçtir; ödeme havale/EFT ile." align="center" />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {mbosPlans.map((p) => (
              <Reveal key={p.code} className={`relative flex flex-col rounded-2xl border p-7 ${p.highlight ? "border-electric-500 shadow-[0_30px_60px_-30px_rgba(47,107,255,0.45)]" : "border-line"}`}>
                {p.highlight && <span className="absolute -top-3 left-7 rounded-full bg-electric-500 px-3 py-1 text-xs font-medium text-white">En çok tercih edilen</span>}
                <h3 className="text-xl font-semibold text-ink">MBOS {p.name}</h3>
                <p className="mt-1 text-sm text-slate-text">{p.tagline}</p>
                <p className="mt-6 text-4xl font-semibold text-ink">{tl(p.price)} TL<span className="text-base font-normal text-slate-text"> / ay</span></p>
                <p className="text-xs text-slate-text">+ KDV{p.code === "enterprise" ? " · ihtiyaca göre genişletilebilir" : ""}</p>
                <ul className="mt-6 flex-1 space-y-2.5 text-[15px] text-ink">
                  <li className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-electric-600" />{tl(p.limits.users)} kullanıcı</li>
                  <li className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-electric-600" />{tl(p.limits.customers)} müşteri, {tl(p.limits.products)} ürün</li>
                  <li className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-electric-600" />Ayda {tl(p.limits.ai)} AI asistan isteği</li>
                  <li className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-electric-600" />{tl(p.limits.automations)} otomasyon, {tl(p.limits.forms)} form</li>
                  {p.extras.pdf && <li className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-electric-600" />PDF rapor + AI yönetici özeti</li>}
                  {p.extras.webhooks && <li className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-electric-600" />Webhook / n8n entegrasyonu</li>}
                  <li className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-electric-600" />Destek: {p.support}</li>
                </ul>
                <a href={mbosUrls.register} className={`${buttonBase} mt-8 w-full ${p.highlight ? buttonStyles.primary : buttonStyles["ghost-dark"]}`}>Ücretsiz deneyin</a>
              </Reveal>
            ))}
          </div>

          <div className="mt-20">
            <h3 className="text-center text-2xl font-semibold text-ink">Paket karşılaştırması</h3>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-[640px] text-left text-[14.5px]">
                <thead className="bg-mist"><tr><th className="px-5 py-4 font-medium text-slate-text">Özellik</th>{mbosPlans.map((p) => <th key={p.code} className="px-5 py-4 text-center font-semibold text-ink">{p.name}<span className="block text-xs font-normal text-slate-text">{tl(p.price)} TL/ay</span></th>)}</tr></thead>
                <tbody className="divide-y divide-line">
                  {rows.map((r) => <tr key={r.label}><td className="px-5 py-3.5 text-ink">{r.label}</td>{mbosPlans.map((p) => <td key={p.code} className="px-5 py-3.5 text-center text-slate-text"><Cell v={r.get(p)} /></td>)}</tr>)}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-center text-sm text-slate-text">WhatsApp ve Instagram (resmi Meta) entegrasyonu hazırlanıyor; pilot müşterilerle açılacak.</p>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Nasıl başlarım" title="Beş adımda kullanmaya başlayın" align="center" />
          <ol className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {["İşletmenizi kaydedin", "Hesabınız onaylanır (genellikle aynı gün)", "Ürünlerinizi ve ekibinizi ekleyin", "Sohbeti web sitenize ekleyin", "Paketinizi seçip havaleyle ödeyin"].map((s, i) => (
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
