import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { serviceIcons } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { routes } from "@/config/navigation";

export function ServicesGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <ul className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => {
        const Icon = serviceIcons[s.icon];
        return (
          <Reveal as="li" key={s.slug} delay={(i % 3) * 0.08} className="border-r border-b border-line">
            <Link
              href={`${routes.services}/${s.slug}`}
              className="group relative flex h-full flex-col p-8 transition-colors duration-500 hover:bg-mist lg:p-10"
            >
              <div className="flex items-start justify-between">
                <span className="flex size-12 items-center justify-center rounded-xl border border-line bg-white text-electric-500 transition-colors group-hover:border-electric-500/30">
                  <Icon className="size-[22px]" strokeWidth={1.5} aria-hidden />
                </span>
                <span className="font-mono text-xs text-slate-text/60">{s.index}</span>
              </div>
              <p lang="en" className="mt-10 font-mono text-[10.5px] tracking-[0.14em] text-electric-600 uppercase">{s.titleEn}</p>
              <h3 className="mt-3 text-[1.4rem] leading-snug font-semibold text-ink">{s.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-text">{s.summary}</p>
              {detailed && (
                <ul className="mt-6 space-y-2 border-t border-line pt-6">
                  {s.capabilities.map((c) => (
                    <li key={c.title} className="flex items-center gap-2.5 text-[14px] text-ink/80">
                      <span className="size-1 rounded-full bg-electric-500" />
                      {c.title}
                    </li>
                  ))}
                </ul>
              )}
              <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-[14px] font-medium text-ink">
                Hizmeti inceleyin
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </span>
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-electric-500 to-violet-500 transition-transform duration-500 group-hover:scale-x-100" />
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}
