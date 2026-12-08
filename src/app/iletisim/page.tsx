import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessagesSquare, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { routes } from "@/config/navigation";
import { hasAnyContactInfo, siteConfig } from "@/config/site";
import { contactDeliveryConfigured, serviceOptions } from "@/lib/contact";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = buildMetadata({
  title: "İletişim — Projeniz Hakkında Konuşalım",
  description:
    "Yeni bir yazılım projesi, yapay zekâ uygulaması veya dijital dönüşüm ihtiyacınız mı var? Manifest Technology ile iletişime geçin, ihtiyacınızı bize anlatın.",
  path: routes.contact,
});

const steps = [
  "Talebinizi inceleriz ve gerekirse ek sorularımızı iletiriz.",
  "Kısa bir keşif görüşmesiyle ihtiyacınızı birlikte netleştiririz.",
  "Kapsam, yaklaşım ve zaman planını içeren önerimizi paylaşırız.",
];

export default function ContactPage() {
  const { email, phone, address, workingHours } = siteConfig.contact;
  const configured = contactDeliveryConfigured().any;
  return (
    <>
      <PageHero
        eyebrow="İletişim"
        title="Projeniz hakkında konuşalım."
        description="Yeni bir yazılım projesi, yapay zekâ uygulaması veya dijital dönüşüm ihtiyacınız mı var? İhtiyacınızı bize anlatın."
        crumbs={[{ label: "İletişim", href: routes.contact }]}
      />
      <section className="section bg-paper">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.5fr]">
          <div className="space-y-6">
            <Reveal className="rounded-2xl border border-line bg-mist p-8">
              <MessagesSquare className="size-7 text-electric-500" strokeWidth={1.5} aria-hidden />
              <h2 className="mt-6 text-2xl font-semibold">Sonraki adımlar</h2>
              <ol className="mt-6 space-y-4">
                {steps.map((s, i) => (
                  <li key={s} className="flex gap-4 text-[15px] leading-relaxed text-slate-text">
                    <span className="font-mono text-sm text-electric-600">{String(i + 1).padStart(2, "0")}</span>
                    {s}
                  </li>
                ))}
              </ol>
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
              </Reveal>
            )}
          </div>

          <Reveal delay={0.1} className="rounded-[24px] border border-line bg-white p-7 shadow-[0_40px_80px_-50px_rgba(13,18,38,0.35)] sm:p-10">
            <h2 className="text-2xl font-semibold">Proje talep formu</h2>
            <p className="mt-2 mb-8 text-[15px] text-slate-text">* ile işaretli alanların doldurulması zorunludur.</p>
            <ContactForm serviceOptions={serviceOptions} configured={configured} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
