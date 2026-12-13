import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { routes } from "@/config/navigation";
import { getService, services } from "@/content/services";
import { projects } from "@/content/projects";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { Reveal } from "@/components/ui/Reveal";
import { serviceIcons } from "@/components/ui/icons";
import { Photo } from "@/components/visuals/Photo";
import { serviceMedia } from "@/content/media";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hizmetlerimiz/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({ title: s.seo.title, description: s.seo.description, path: `${routes.services}/${s.slug}` });
}

export default async function ServiceDetailPage({ params }: PageProps<"/hizmetlerimiz/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const Icon = serviceIcons[service.icon];
  const related = projects.filter((p) => service.relatedProjects.includes(p.slug));
  const others = services.filter((s) => s.slug !== service.slug);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    alternateName: service.titleEn,
    description: service.seo.description,
    provider: { "@type": "Organization", name: "Manifest Technology" },
    areaServed: "TR",
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <PageHero
        eyebrow={`Hizmetlerimiz · ${service.index}`}
        title={service.title}
        description={service.summary}
        crumbs={[
          { label: "Hizmetlerimiz", href: routes.services },
          { label: service.title, href: `${routes.services}/${service.slug}` },
        ]}
        aside={
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-white/10">
            <Photo media={serviceMedia(service.slug)} sizes="(min-width:1024px) 40vw, 100vw" priority />
            <span className="absolute bottom-5 left-5 flex size-14 items-center justify-center rounded-2xl bg-white/95 text-electric-600 shadow-lg">
              <Icon className="size-7" strokeWidth={1.5} aria-hidden />
            </span>
          </div>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <QuoteButton service={service.slug} source={`hizmet:${service.slug}:hero`} className="px-8 py-4 text-base">
            Teklif Al
          </QuoteButton>
          <ButtonLink href={routes.services} variant="ghost-light" arrow={false}>
            Tüm hizmetler
          </ButtonLink>
        </div>
      </PageHero>

      <section className="section bg-paper">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="eyebrow mb-5 text-electric-600">Genel bakış</p>
            <h2 className="text-3xl leading-tight font-semibold sm:text-4xl">Yaklaşımımız</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xl leading-relaxed text-ink/85">{service.intro}</p>
          </Reveal>
        </div>

        <div className="container-x mt-20">
          <p className="eyebrow mb-8 text-electric-600">Kapsam</p>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.map((c, i) => (
              <Reveal as="li" key={c.title} delay={(i % 3) * 0.06} className="bg-white p-8">
                <span className="font-mono text-xs text-electric-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-semibold text-ink">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-text">{c.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="container-x mt-14">
          <Reveal className="flex flex-col gap-6 rounded-2xl border border-electric-500/20 bg-gradient-to-r from-electric-500/[0.06] to-violet-500/[0.06] p-8 sm:flex-row sm:items-center sm:justify-between lg:p-10">
            <div>
              <p className="text-xl font-semibold text-ink">{service.title} için teklif alın</p>
              <p className="mt-1.5 text-[15px] text-slate-text">İhtiyacınızı birkaç dakikada anlatın; kapsam ve yaklaşım önerimizle size dönelim.</p>
            </div>
            <QuoteButton service={service.slug} source={`hizmet:${service.slug}:icerik`} className="shrink-0">
              Teklif Al
            </QuoteButton>
          </Reveal>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal className="rounded-2xl border border-line bg-white p-9">
            <p className="eyebrow mb-6 text-electric-600">Süreç</p>
            <h2 className="text-2xl font-semibold">Nasıl ilerliyoruz?</h2>
            <ol className="mt-8 space-y-5">
              {service.approach.map((a, i) => (
                <li key={a} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-navy-900 font-mono text-xs text-white">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-[15.5px] text-ink/85">{a}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={0.1} className="rounded-2xl border border-line bg-white p-9">
            <p className="eyebrow mb-6 text-electric-600">Hedeflenen kazanımlar</p>
            <h2 className="text-2xl font-semibold">Ne elde edersiniz?</h2>
            <ul className="mt-8 space-y-4">
              {service.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-[15.5px] text-ink/85">
                  <Check className="mt-0.5 size-5 shrink-0 text-electric-500" aria-hidden />
                  {o}
                </li>
              ))}
            </ul>
            <div className="mt-10 border-t border-line pt-8">
              <p className="eyebrow mb-4 text-slate-text/70">İlgili teknolojiler</p>
              <ul className="flex flex-wrap gap-2">
                {service.technologies.map((t) => (
                  <li key={t} className="rounded-full border border-line bg-mist px-3 py-1 font-mono text-[12px] text-ink/80">{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-paper">
          <div className="container-x">
            <p className="eyebrow mb-5 text-electric-600">İlgili projeler</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">Bu alandaki çalışmalarımız</h2>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {related.slice(0, 2).map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-line bg-paper py-16">
        <div className="container-x">
          <p className="eyebrow mb-6 text-slate-text/70">Diğer hizmetlerimiz</p>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug} className="border-b border-line">
                <Link href={`${routes.services}/${o.slug}`} className="group flex items-center justify-between py-4 text-[15.5px] font-medium text-ink hover:text-electric-600">
                  {o.title}
                  <ArrowUpRight className="size-4 opacity-40 transition-opacity group-hover:opacity-100" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={`${service.title} ihtiyacınızı konuşalım.`} button="Teklif Al" service={service.slug} source={`hizmet:${service.slug}:alt`} />
    </>
  );
}
