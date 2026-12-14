import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckCircle2, Clock, Mail, MapPin, MessagesSquare, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { routes } from "@/config/navigation";
import { hasAnyContactInfo, siteConfig } from "@/config/site";
import { quoteDeliveryConfig } from "@/lib/quote/server/config";
import { PageHero } from "@/components/layout/PageHero";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { Photo } from "@/components/visuals/Photo";
import { media } from "@/content/media";
import { FaWhatsapp } from "react-icons/fa6";
import { SocialLinks } from "@/components/brand/SocialLinks";
import { formatWhatsappNumber, whatsappHref } from "@/lib/whatsapp";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = buildMetadata({
  title: "Teklif Al — Yazılım ve Yapay Zekâ Projeleri",
  description:
    "Yapay zekâ, özel yazılım, otomasyon veya web platformu projeniz için ücretsiz teklif talebi oluşturun. İhtiyacınızı anlatın, size dönüş yapalım.",
  path: routes.contact,
});

const steps = [
  "Talebinizi inceleriz ve gerekirse ek sorularımızı iletiriz.",
  "Kısa bir keşif görüşmesiyle ihtiyacınızı birlikte netleştiririz.",
  "Kapsam, yaklaşım ve zaman planını içeren teklifimizi paylaşırız.",
];

const assurances = [
  "Teklif talebi ücretsizdir ve hiçbir taahhüt gerektirmez.",
  "Sitede ödeme alınmaz; kapsam netleşmeden fiyatlandırma yapılmaz.",
  "Paylaştığınız bilgiler yalnızca talebinize dönüş için kullanılır.",
];

function FormFallback() {
  return (
    <div className="space-y-5" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="h-[52px] animate-pulse rounded-xl bg-mist" />
      ))}
      <div className="h-36 animate-pulse rounded-xl bg-mist" />
    </div>
  );
}

export default function ContactPage() {
  const { email, phone, address, workingHours } = siteConfig.contact;
  const configured = quoteDeliveryConfig().any;
  const wa = whatsappHref("Merhaba, Manifest Technology web sitesinden ulaşıyorum. Bir proje hakkında görüşmek istiyorum.");
  return (
    <>
      <PageHero
        eyebrow="Teklif Al · İletişim"
        title="Projeniz hakkında konuşalım."
        description="Yeni bir yazılım projesi, yapay zekâ uygulaması veya dijital dönüşüm ihtiyacınız mı var? İhtiyacınızı bize anlatın, size özel teklifimizi hazırlayalım."
        crumbs={[{ label: "Teklif Al", href: routes.contact }]}
      />
      <section className="border-b border-line bg-mist py-8">
        <div className="container-x flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow text-electric-600">Manifest Business OS</p>
            <h2 className="mt-2 text-xl font-semibold text-ink">Önce sistemi kendiniz deneyin.</h2>
            <p className="mt-1 text-sm text-slate-text">Kayıt olmadan, kart bilgisi vermeden ücretsiz demoyu açabilirsiniz.</p>
          </div>
          <a
            href={routes.mbosDemo}
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-electric-500 px-6 py-3 font-medium text-white transition-colors hover:bg-electric-600"
          >
            Ücretsiz Demo
          </a>
        </div>
      </section>
      <section className="section bg-paper">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.5fr]">
          <div className="order-2 space-y-6 lg:order-1">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
              <Photo media={media.pages.contact} sizes="(min-width:1024px) 35vw, 100vw" iconScale="sm" />
            </div>
            <Reveal className="rounded-2xl border border-line bg-mist p-8">
              <MessagesSquare className="size-7 text-electric-500" strokeWidth={1.5} aria-hidden />
              <h2 className="mt-6 text-2xl font-semibold">Talebinizden sonra</h2>
              <ol className="mt-6 space-y-4">
                {steps.map((s, i) => (
                  <li key={s} className="flex gap-4 text-[15px] leading-relaxed text-slate-text">
                    <span className="font-mono text-sm text-electric-600">{String(i + 1).padStart(2, "0")}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.05} className="rounded-2xl border border-line p-8">
              <ul className="space-y-3">
                {assurances.map((a) => (
                  <li key={a} className="flex gap-3 text-[14.5px] leading-relaxed text-ink/85">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-electric-500" aria-hidden />
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>

            {hasAnyContactInfo() && (
              <Reveal delay={0.08} className="rounded-2xl border border-line p-8">
                <h2 className="text-lg font-semibold">İletişim bilgileri</h2>
                <ul className="mt-5 space-y-4 text-[15px] text-ink/85">
                  {email && (
                    <li className="flex items-center gap-3">
                      <Mail className="size-4 text-electric-500" aria-hidden />
                      <a href={`mailto:${email}`} className="hover:text-electric-600">{email}</a>
                    </li>
                  )}
                  {phone && (
                    <li className="flex items-center gap-3">
                      <Phone className="size-4 text-electric-500" aria-hidden />
                      <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-electric-600">{phone}</a>
                    </li>
                  )}
                  {wa && (
                    <li className="flex items-center gap-3">
                      <FaWhatsapp className="size-4 text-[#25D366]" aria-hidden />
                      <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-electric-600">
                        WhatsApp: {formatWhatsappNumber()}
                      </a>
                    </li>
                  )}
                  {address && (
                    <li className="flex items-start gap-3">
                      <MapPin className="mt-0.5 size-4 text-electric-500" aria-hidden />
                      {address}
                    </li>
                  )}
                  {workingHours && (
                    <li className="flex items-center gap-3">
                      <Clock className="size-4 text-electric-500" aria-hidden />
                      {workingHours}
                    </li>
                  )}
                </ul>
                <div className="mt-6 border-t border-line pt-6">
                  <SocialLinks tone="dark" />
                </div>
              </Reveal>
            )}
          </div>

          <div
            id="teklif-formu"
            className="order-1 scroll-mt-28 rounded-[24px] border border-line bg-white p-6 shadow-[0_40px_80px_-50px_rgba(13,18,38,0.35)] sm:p-10 lg:order-2"
          >
            <p className="eyebrow mb-3 text-electric-600">Teklif talep formu</p>
            <h2 className="text-2xl font-semibold sm:text-3xl">Size özel teklif alın</h2>
            <p className="mt-2 mb-8 text-[15px] text-slate-text">* ile işaretli alanların doldurulması zorunludur.</p>
            <Suspense fallback={<FormFallback />}>
              <QuoteForm configured={configured} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
