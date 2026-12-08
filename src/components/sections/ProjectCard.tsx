import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { routes } from "@/config/navigation";

export function ProjectCard({ project, featured = false, theme = "light" }: { project: Project; featured?: boolean; theme?: "light" | "dark" }) {
  const dark = theme === "dark";
  const href = `${routes.projects}/${project.slug}`;
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-[22px] border transition-all duration-500 ${
        dark ? "border-white/10 bg-navy-900/60 hover:border-white/25" : "border-line bg-white hover:shadow-[0_40px_80px_-40px_rgba(13,18,38,0.35)]"
      } ${featured ? "lg:grid lg:grid-cols-[1.15fr_1fr]" : ""}`}
    >
      <Link href={href} aria-label={`${project.name} detayları`} className={`block overflow-hidden ${featured ? "lg:h-full" : ""}`}>
        <ProjectVisual
          kind={project.visual}
          className={`aspect-[16/10] w-full transition-transform duration-700 group-hover:scale-[1.03] ${featured ? "lg:aspect-auto lg:h-full lg:min-h-[420px]" : ""}`}
        />
      </Link>
      <div className="flex flex-1 flex-col p-7 sm:p-9">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge label={project.status} tone={project.statusTone} theme={dark ? "light" : "dark"} />
        </div>
        <p lang="en" className={`mt-6 font-mono text-[10.5px] tracking-[0.14em] uppercase ${dark ? "text-electric-300" : "text-electric-600"}`}>
          {project.categories.join(" / ")}
        </p>
        <h3 className={`mt-3 text-[1.75rem] font-semibold ${dark ? "text-white" : "text-ink"}`}>
          <Link href={href}>{project.name}</Link>
        </h3>
        <p className={`mt-4 text-[15px] leading-relaxed ${dark ? "text-white/65" : "text-slate-text"}`}>{project.summary}</p>
        <div className={`mt-7 border-t pt-6 ${dark ? "border-white/10" : "border-line"}`}>
          <p className={`eyebrow mb-3 ${dark ? "text-white/40" : "text-slate-text/70"}`}>Teknik kapsam</p>
          <ul className="flex flex-wrap gap-2">
            {project.scope.slice(0, featured ? 6 : 4).map((s) => (
              <li
                key={s}
                className={`rounded-full border px-3 py-1 text-[12.5px] ${dark ? "border-white/12 text-white/70" : "border-line text-ink/75"}`}
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
        <Link
          href={href}
          className={`mt-auto inline-flex items-center gap-1.5 pt-8 text-[14.5px] font-medium ${dark ? "text-white" : "text-ink"}`}
        >
          Detayları İnceleyin
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
