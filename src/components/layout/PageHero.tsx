import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";

export function PageHero({
  eyebrow,
  eyebrowLang,
  title,
  description,
  crumbs,
  children,
  aside,
}: {
  eyebrow: string;
  eyebrowLang?: string;
  title: ReactNode;
  description?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pt-36 pb-20 text-white sm:pt-40 lg:pb-28">
      <div className="grid-lines-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-electric-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-30%] left-[-10%] h-[420px] w-[420px] rounded-full bg-violet-500/10 blur-[120px]" />
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} />
        <div className={`grid gap-12 ${aside ? "lg:grid-cols-[1.25fr_1fr] lg:items-end" : ""}`}>
          <Reveal>
            <p lang={eyebrowLang} className="eyebrow mb-6 text-electric-300">{eyebrow}</p>
            <h1 className="max-w-4xl text-[2.5rem] leading-[1.05] font-semibold sm:text-6xl lg:text-[4.2rem]">{title}</h1>
            {description && <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/65 sm:text-xl">{description}</p>}
            {children && <div className="mt-10">{children}</div>}
          </Reveal>
          {aside && <Reveal delay={0.15}>{aside}</Reveal>}
        </div>
      </div>
    </section>
  );
}
