import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { serviceMedia } from "@/content/media";
import { serviceIcons } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { Photo } from "@/components/visuals/Photo";
import { routes } from "@/config/navigation";

/** Altı hizmet bloğu: görsel, başlık, özet, (isteğe bağlı) kapsam listesi ve teklif bağlantısı. */
export function ServicesGrid({ detailed = false, source = "hizmet-listesi" }: { detailed?: boolean; source?: string }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => {
        const Icon = serviceIcons[s.icon];
        const href = `${routes.services}/${s.slug}`;
        return (
          <Reveal as="li" key={s.slug} delay={(i % 3) * 0.08}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_40px_70px_-40px_rgba(13,18,38,0.45)]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
                  <Photo media={serviceMedia(s.slug)} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" iconScale="sm" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 flex size-11 items-center justify-center rounded-xl bg-white/95 text-electric-600 shadow-sm">
                  <Icon className="size-[20px]" strokeWidth={1.7} aria-hidden />
                </span>
                <span className="absolute right-4 bottom-4 font-mono text-[13px] font-medium text-white/90">{s.index}</span>
              </div>
              <div className="flex flex-1 flex-col p-7 lg:p-8">
                <h3 className="text-[1.35rem] leading-snug font-bold text-ink">
                  {/* Kartın tamamını tıklanabilir yapan "uzatılmış" bağlantı */}
                  <Link href={href} className="after:absolute after:inset-0 after:content-['']">
                    {s.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-text">{s.summary}</p>
                {detailed && (
                  <ul className="mt-6 space-y-2 border-t border-line pt-6">
                    {s.capabilities.map((c) => (
                      <li key={c.title} className="flex items-center gap-2.5 text-[14px] text-ink/80">
                        <span className="size-1.5 rotate-45 bg-electric-500" />
                        {c.title}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto flex items-center justify-between gap-4 pt-7">
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink">
                    Hizmeti inceleyin
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
                  <QuoteLink
                    service={s.slug}
                    source={`${source}:${s.slug}`}
                    ariaLabel={`${s.title} için teklif alın`}
                    className="relative z-10 rounded-full border border-electric-500/30 bg-white px-4 py-2 text-[13px] font-semibold text-electric-600 transition-colors hover:bg-electric-500 hover:text-white"
                  >
                    Teklif Al
                  </QuoteLink>
                </div>
              </div>
            </article>
          </Reveal>
        );
      })}
    </ul>
  );
}
