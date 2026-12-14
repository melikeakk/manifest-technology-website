import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowLeft, ArrowRight, Award } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { routes } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getProject, projects } from "@/content/projects";
import { services } from "@/content/services";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projelerimiz/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return buildMetadata({ title: p.seo.title, description: p.seo.description, path: `${routes.projects}/${p.slug}` });
}

export default async function ProjectDetailPage({ params }: PageProps<"/projelerimiz/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const relatedServices = services.filter((s) => project.relatedServices.includes(s.slug));
  const recognitions = siteConfig.recognitions.filter((r) => r.project === project.slug && r.visible);

  return (
    <>
      <PageHero
        eyebrow={project.categories.join(" / ")}
        title={project.name}
        description={project.summary}
        crumbs={[
          { label: "Projelerimiz", href: routes.projects },
          { label: project.name, href: `${routes.projects}/${project.slug}` },
        ]}
      >
        <StatusBadge label={project.status} tone={project.statusTone} theme="light" />

        {project.slug === "manifest-business-os" && (
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={routes.mbosDemo}
              className="inline-flex items-center gap-2 rounded-full bg-electric-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-electric-600"
            >
              Ücretsiz Demo Deneyin
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href={routes.mbos}
              className="inline-flex items-center rounded-full border border-white/30 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10"
            >
              Ürün Detayları
            </a>
          </div>
        )}
      </PageHero>

      <section className="bg-navy-950 pb-16">
        <div className="container-x">
          <Reveal>
            <ProjectVisual kind={project.visual} className="aspect-[16/9] w-full rounded-[24px] border border-white/10 sm:aspect-[21/9]" />
          </Reveal>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-x grid gap-16 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Reveal>
              <h2 className="mb-5 text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">Proje Hakkında</h2>
              {project.description.map((d) => (
                <p key={d} className="mb-6 text-lg leading-relaxed text-ink/85">{d}</p>
              ))}
            </Reveal>

            <Reveal className="mt-14">
              <h2 className="mb-5 text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">Çözülen Problem</h2>
              <p className="text-[17px] leading-relaxed text-slate-text">{project.problem}</p>
            </Reveal>

            <Reveal className="mt-14">
              <h2 className="mb-5 text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">Yaklaşımımız</h2>
              <ol className="space-y-4">
                {project.approach.map((a, i) => (
                  <li key={a} className="flex gap-4 border-b border-line pb-4">
                    <span className="font-mono text-sm text-electric-600">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[16px] text-ink/85">{a}</span>
                  </li>
                ))}
              </ol>
            </Reveal>

            {project.modules && (
              <Reveal className="mt-14">
                <h2 className="mb-5 text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">Modüller</h2>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {project.modules.map((m) => (
                    <li key={m.name} className="rounded-2xl border border-line p-6">
                      <p className="text-lg font-bold text-ink">{m.name}</p>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-slate-text">{m.text}</p>
                      <p className="mt-4 font-mono text-[11px] tracking-wide text-violet-500">● {m.status}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Reveal className="rounded-2xl border border-line bg-mist p-7">
              <dl className="space-y-6">
                <div>
                  <dt className="text-[15px] font-bold text-ink">Kategori</dt>
                  <dd className="mt-2 text-[15px] text-ink">{project.categories.join(" · ")}</dd>
                </div>
                <div>
                  <dt className="text-[15px] font-bold text-ink">Proje Durumu</dt>
                  <dd className="mt-2"><StatusBadge label={project.status} tone={project.statusTone} /></dd>
                </div>
                <div>
                  <dt className="mb-3 text-[15px] font-bold text-ink">Teknik Kapsam</dt>
                  <dd>
                    <ul className="space-y-2">
                      {project.scope.map((s) => (
                        <li key={s} className="flex items-center gap-2.5 text-[14.5px] text-ink/85">
                          <span className="size-1 rounded-full bg-electric-500" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt className="mb-3 text-[15px] font-bold text-ink">Teknolojiler</dt>
                  <dd className="flex flex-wrap gap-2">
                    {project.stack.map((t) => (
                      <span key={t} className="rounded-full border border-line bg-white px-3 py-1 font-mono text-[12px] text-ink/80">{t}</span>
                    ))}
                  </dd>
                </div>
              </dl>
            </Reveal>

            {recognitions.length > 0 && (
              <Reveal className="rounded-2xl border border-line p-7">
                <p className="mb-4 text-[15px] font-bold text-ink">Program</p>
                <ul className="space-y-3">
                  {recognitions.map((r) => (
                    <li key={r.label} className="flex gap-3 text-[14.5px] text-ink/85">
                      <Award className="mt-0.5 size-4 shrink-0 text-electric-500" aria-hidden />
                      {r.label}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            <Reveal className="flex gap-3 rounded-2xl border border-amber-300/60 bg-amber-50 p-6 text-[14px] leading-relaxed text-amber-950">
              <AlertCircle className="mt-0.5 size-5 shrink-0 text-amber-600" aria-hidden />
              <p>{project.statusNote}</p>
            </Reveal>

            {relatedServices.length > 0 && (
              <Reveal className="rounded-2xl border border-line p-7">
                <p className="mb-4 text-[15px] font-bold text-ink">İlgili Hizmetler</p>
                <ul className="space-y-2">
                  {relatedServices.map((s) => (
                    <li key={s.slug}>
                      <Link href={`${routes.services}/${s.slug}`} className="text-[15px] font-medium text-ink hover:text-electric-600">
                        {s.title} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </aside>
        </div>
      </section>

      <nav aria-label="Diğer projeler" className="border-t border-line bg-paper">
        <div className="container-x grid sm:grid-cols-2">
          <Link href={`${routes.projects}/${prev.slug}`} className="group flex items-center gap-4 border-line py-10 sm:border-r sm:pr-8">
            <ArrowLeft className="size-5 text-slate-text transition-transform group-hover:-translate-x-1" aria-hidden />
            <span>
              <span className="eyebrow block text-slate-text/70">Önceki proje</span>
              <span className="mt-1 block text-xl font-semibold text-ink">{prev.name}</span>
            </span>
          </Link>
          <Link href={`${routes.projects}/${next.slug}`} className="group flex items-center justify-end gap-4 border-t border-line py-10 text-right sm:border-t-0 sm:pl-8">
            <span>
              <span className="eyebrow block text-slate-text/70">Sonraki proje</span>
              <span className="mt-1 block text-xl font-semibold text-ink">{next.name}</span>
            </span>
            <ArrowRight className="size-5 text-slate-text transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </nav>

      <CtaBand source={`proje:${project.slug}`} />
    </>
  );
}