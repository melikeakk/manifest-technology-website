import { processSteps } from "@/content/process";
import { Reveal } from "@/components/ui/Reveal";

export function ProcessSteps() {
  return (
    <ol className="relative grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((s, i) => (
        <Reveal as="li" key={s.no} delay={i * 0.08} className="relative bg-white p-8 lg:p-9">
          <div className="flex items-center gap-3">
            <span className="font-display text-[2.6rem] leading-none font-semibold text-transparent [-webkit-text-stroke:1px_var(--color-electric-500)]">
              {s.no}
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-electric-500/40 to-transparent" />
          </div>
          <h3 className="mt-8 text-xl font-semibold text-ink">{s.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-text">{s.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}
