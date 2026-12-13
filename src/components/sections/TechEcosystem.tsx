import Link from "next/link";
import { techCategories } from "@/content/technologies";
import { projects } from "@/content/projects";
import { techIcons } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { routes } from "@/config/navigation";

const projectName = (slug: string) => projects.find((p) => p.slug === slug)?.name ?? slug;

export function TechEcosystem({ showUsage = false }: { showUsage?: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {techCategories.map((cat, i) => {
        const Icon = techIcons[cat.icon];
        return (
          <Reveal key={cat.id} delay={(i % 3) * 0.08} className="rounded-2xl border border-line bg-white p-7">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-navy-900 text-electric-300">
                <Icon className="size-[18px]" strokeWidth={1.6} aria-hidden />
              </span>
              <h3 className="text-[17px] font-semibold text-ink">{cat.title}</h3>
            </div>
            <p className="mt-4 text-[14px] leading-relaxed text-slate-text">{cat.description}</p>
            <ul className="mt-6 space-y-3">
              {cat.items.map((t) => (
                <li key={t.name} className="rounded-xl border border-line bg-mist/60 px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[13px] font-medium text-ink">{t.name}</span>
                  </div>
                  {showUsage && (
                    <>
                      <p className="mt-1 text-[13px] text-slate-text">{t.note}</p>
                      {t.usedIn && t.usedIn.length > 0 && (
                        <p className="mt-2 flex flex-wrap gap-1.5">
                          {t.usedIn.map((slug) => (
                            <Link
                              key={slug}
                              href={`${routes.projects}/${slug}`}
                              className="rounded-full bg-electric-500/10 px-2 py-0.5 text-[11.5px] font-medium text-electric-600 hover:bg-electric-500/20"
                            >
                              Proje: {projectName(slug)}
                            </Link>
                          ))}
                        </p>
                      )}
                    </>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        );
      })}
    </div>
  );
}
