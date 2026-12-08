const tones = {
  validation: "bg-amber-400",
  mvp: "bg-electric-400",
  development: "bg-violet-400",
} as const;

export function StatusBadge({
  label,
  tone,
  theme = "dark",
}: {
  label: string;
  tone: keyof typeof tones;
  theme?: "dark" | "light";
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] tracking-wide ${
        theme === "light" ? "border-white/15 bg-white/5 text-white/80" : "border-ink/10 bg-mist text-slate-text"
      }`}
    >
      <span className={`relative flex size-1.5`}>
        <span className={`absolute inline-flex size-full animate-ping rounded-full opacity-60 ${tones[tone]}`} />
        <span className={`relative inline-flex size-1.5 rounded-full ${tones[tone]}`} />
      </span>
      {label}
    </span>
  );
}
