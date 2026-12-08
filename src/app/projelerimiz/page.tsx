import type { Metadata } from "next";
import { Info } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { routes } from "@/config/navigation";
import { projects } from "@/content/projects";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = buildMetadata({
  title: "Projelerimiz — Yapay Zekâ, Platform ve SaaS Çalışmaları",
  description:
    "StratDef AI, Yakında ve Manifest Business OS: Manifest Technology'nin yapay zekâ destekli karar destek, konum tabanlı platform ve işletme yönetim sistemi projeleri.",
  path: routes.projects,
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projelerimiz"
        title="Fikirden ürüne: geliştirdiğimiz projeler."
        description="Yapay zekâ destekli karar destekten konum tabanlı platformlara ve işletme yazılımlarına kadar kendi projelerimizde edindiğimiz deneyimi müşterilerimizin çalışmalarına taşıyoruz."
        crumbs={[{ label: "Projelerimiz", href: routes.projects }]}
      />
      <section className="section bg-paper">
        <div className="container-x">
          <Reveal className="mb-12 flex gap-4 rounded-2xl border border-line bg-mist p-6 text-[15px] leading-relaxed text-slate-text">
            <Info className="mt-0.5 size-5 shrink-0 text-electric-500" aria-hidden />
            <p>
              Aşağıdaki projeler Manifest Technology'nin kendi geliştirme çalışmalarıdır. Her projenin güncel aşamasını
              kartlarda ve detay sayfalarında açıkça belirtiyoruz; tamamlanmamış özellikleri kullanıma hazırmış gibi sunmuyoruz.
            </p>
          </Reveal>
          <div className="grid gap-8">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05}>
                <ProjectCard project={p} featured />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
