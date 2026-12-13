import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { routes } from "@/config/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { HeroVisual } from "@/components/visuals/HeroVisual";
import { Photo } from "@/components/visuals/Photo";
import { media } from "@/content/media";
import { TechEcosystem } from "@/components/sections/TechEcosystem";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = buildMetadata({
  title: "Teknoloji ve Yetkinliklerimiz",
  description:
    "Python, TypeScript, React, Next.js, Node.js, PostgreSQL, PostGIS, Docker, LLM ve makine öğrenmesi: projelerimizde kullandığımız teknolojiler.",
  path: routes.technology,
});

const capabilities = [
  {
    title: "Yapay zekâ ve karar destek",
    text: "Dil modelleri, makine öğrenmesi ve çok kriterli değerlendirme yaklaşımlarını iş problemlerine uygulama.",
  },
  {
    title: "Coğrafi ve mekânsal veri",
    text: "Konum tabanlı arama, mekânsal sorgular, yükseklik (DEM) ve raster verilerin işlenmesi.",
  },
  {
    title: "Ölçeklenebilir web mimarisi",
    text: "API tabanlı backend, modern frontend ve yayına alma süreçlerini birlikte tasarlama.",
  },
  {
    title: "Otomasyon ve entegrasyon",
    text: "Sistemler arası veri akışı, iş akışı otomasyonu ve yapay zekâ destekli süreç adımları.",
  },
];

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Teknoloji ve Yetkinliklerimiz"
        title="Doğru iş için doğru teknoloji."
        description="Teknoloji seçimlerimizi trendlere göre değil; projenin ihtiyacına, ölçeklenebilirliğe ve uzun vadeli bakım kolaylığına göre yapıyoruz. Aşağıda yalnızca projelerimizde fiilen kullandığımız teknolojiler yer alır."
        crumbs={[{ label: "Teknoloji", href: routes.technology }]}
        aside={
          <div className="hidden justify-end lg:flex">
            <HeroVisual />
          </div>
        }
      />
      <section className="section bg-paper">
        <div className="container-x">
          <SectionHeading
            eyebrow="Yetkinlik alanları"
            title="Neleri iyi yapıyoruz?"
          />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {capabilities.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 0.06} className="bg-white p-9">
                <span className="font-mono text-xs text-electric-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl font-semibold text-ink">{c.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-slate-text">{c.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-paper pb-4">
        <div className="container-x">
          <div className="relative aspect-[21/9] overflow-hidden rounded-[24px]">
            <Photo media={media.pages.technology} sizes="(min-width:1240px) 1200px, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 max-w-md text-lg font-semibold text-white sm:bottom-8 sm:left-8 sm:text-2xl">
              Güvenilir altyapı, ölçeklenebilir mimari.
            </p>
          </div>
        </div>
      </section>
      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading
            eyebrow="Teknoloji ekosistemi"
            title="Kategorilere göre teknolojilerimiz."
            description="Bir teknolojinin hangi projemizde kullanıldığını yanındaki etiketten görebilirsiniz."
          />
          <div className="mt-14">
            <TechEcosystem showUsage />
          </div>
        </div>
      </section>
      <CtaBand title="Teknoloji seçimi konusunda desteğe mi ihtiyacınız var?" text="Projeniz için doğru mimariyi ve teknoloji yığınını birlikte belirleyelim." button="Teklif Al" source="teknoloji-cta" />
    </>
  );
}
