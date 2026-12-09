import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { routes } from "@/config/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = buildMetadata({
  title: "Yapay Zekâ ve Yazılım Geliştirme Hizmetleri",
  description:
    "Yapay zekâ, özel yazılım geliştirme, iş süreçleri otomasyonu, web platformları, veri sistemleri ve teknoloji danışmanlığı. Hizmetinizi seçin, teklif alın.",
  path: routes.services,
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Hizmetlerimiz"
        title="İhtiyacınıza göre tasarlanan teknoloji çözümleri."
        description="Altı uzmanlık alanında; analizden mimariye, geliştirmeden yayına almaya kadar uçtan uca çalışıyoruz. Her hizmeti iş hedeflerinizle ve mevcut sistemlerinizle uyumlu olacak şekilde kurguluyoruz."
        crumbs={[{ label: "Hizmetlerimiz", href: routes.services }]}
      />
      <section className="section bg-paper">
        <div className="container-x">
          <ServicesGrid detailed source="hizmetler-sayfasi" />
        </div>
      </section>
      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading
            eyebrow="Nasıl çalışıyoruz"
            title="Her hizmette aynı mühendislik disiplini."
            description="Hangi alanda çalışırsak çalışalım, süreci şeffaf ve ölçülebilir adımlarla yönetiyoruz."
          />
          <div className="mt-16">
            <ProcessSteps />
          </div>
        </div>
      </section>
      <CtaBand title="Hangi hizmetin size uygun olduğundan emin değil misiniz?" text="İhtiyacınızı anlatın; birlikte doğru yaklaşımı belirleyelim." button="Teklif Al" source="hizmetler-cta" />
    </>
  );
}
