import Link from "next/link";

interface MarkProps {
  size?: number;
  className?: string;
  title?: string;
}

/** Manifest Technology monogramı — vektörel, ölçeklenebilir. */
export function LogoMark({ size = 36, className, title }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id="mt-mark" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2F6BFF" />
          <stop offset="1" stopColor="#7B5CFF" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="11" fill="url(#mt-mark)" />
      <path
        d="M13 34V14.5L24 26.5L35 14.5V34"
        fill="none"
        stroke="#fff"
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <circle cx="24" cy="26.5" r="3" fill="#0A1230" stroke="#fff" strokeWidth="1.8" />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const main = tone === "light" ? "text-white" : "text-ink";
  const sub = tone === "light" ? "text-white/55" : "text-slate-text";
  return (
    <Link href="/" aria-label="Manifest Technology — Ana Sayfa" className={`group inline-flex items-center gap-3 ${className}`}>
      <LogoMark size={34} />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[17px] font-semibold tracking-[-0.02em] ${main}`}>Manifest</span>
        <span className={`mt-1 font-mono text-[9.5px] font-medium tracking-[0.28em] ${sub}`}>TECHNOLOGY</span>
      </span>
    </Link>
  );
}
