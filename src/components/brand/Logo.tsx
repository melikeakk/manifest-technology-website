import Link from "next/link";
import {
  ICON_DIAMOND,
  ICON_M,
  ICON_M_TRANSFORM,
  LOGO_DIAMOND,
  LOGO_SUB,
  LOGO_SUB_TRANSFORM,
  LOGO_VIEWBOX,
  LOGO_WORD,
} from "./logo-paths";

/**
 * Manifest Technology logosu: "manifest" yazı logosu + i'nin noktasındaki imza elmas.
 * Glifler vektöre çevrilmiştir; yazı tipi yüklenmese de birebir aynı görünür.
 */
export function LogoWordmark({
  tone = "dark",
  className = "",
  title,
}: {
  tone?: "dark" | "light";
  className?: string;
  title?: string;
}) {
  const ink = tone === "light" ? "#FFFFFF" : "#0D1226";
  const sub = tone === "light" ? "rgba(255,255,255,0.6)" : "#4A5168";
  const gid = `mt-dia-${tone}`;
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2F6BFF" />
          <stop offset="1" stopColor="#7B5CFF" />
        </linearGradient>
      </defs>
      <path d={LOGO_WORD} fill={ink} />
      <path d={LOGO_DIAMOND} fill={`url(#${gid})`} />
      <g transform={LOGO_SUB_TRANSFORM}>
        <path d={LOGO_SUB} fill={sub} />
      </g>
    </svg>
  );
}

/** Kare uygulama ikonu (m + elmas). */
export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id="mt-icon-dia" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2F6BFF" />
          <stop offset="1" stopColor="#7B5CFF" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#0A1230" />
      <g transform={ICON_M_TRANSFORM}>
        <path d={ICON_M} fill="#FFFFFF" />
      </g>
      <path d={ICON_DIAMOND} fill="url(#mt-icon-dia)" />
    </svg>
  );
}

/** Marka elması — sitede vurgu öğesi olarak kullanılır. */
export function Diamond({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block size-2 rotate-45 bg-gradient-to-br from-electric-500 to-violet-500 ${className}`}
    />
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" aria-label="Manifest Technology — Ana Sayfa" className={`inline-flex items-center ${className}`}>
      <LogoWordmark tone={tone} className="h-[40px] w-auto sm:h-[46px]" />
    </Link>
  );
}
