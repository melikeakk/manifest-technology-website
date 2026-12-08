import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "left",
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  action?: ReactNode;
}) {
  const light = tone === "light";
  return (
    <div
      className={`flex flex-col gap-8 ${align === "center" ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between"}`}
    >
      <Reveal className={align === "center" ? "max-w-3xl" : "max-w-3xl"}>
        <p className={`eyebrow mb-5 flex items-center gap-3 ${light ? "text-electric-300" : "text-electric-600"}`}>
          <span className={`h-px w-8 ${light ? "bg-electric-300/60" : "bg-electric-500/60"}`} />
          {eyebrow}
        </p>
        <h2
          className={`text-[2rem] leading-[1.1] font-semibold sm:text-[2.6rem] lg:text-[3.1rem] ${light ? "text-white" : "text-ink"}`}
        >
          {title}
        </h2>
        {description && (
          <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${light ? "text-white/65" : "text-slate-text"}`}>
            {description}
          </p>
        )}
      </Reveal>
      {action && <Reveal delay={0.1} className="shrink-0">{action}</Reveal>}
    </div>
  );
}
