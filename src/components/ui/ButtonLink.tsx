import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export type Variant = "primary" | "secondary" | "ghost-light" | "ghost-dark";

export const buttonStyles: Record<Variant, string> = {
  primary:
    "bg-electric-500 text-white hover:bg-electric-600 shadow-[0_8px_30px_-12px_rgba(47,107,255,0.7)]",
  secondary: "bg-ink text-white hover:bg-navy-800",
  "ghost-light": "border border-white/20 text-white hover:border-white/50 hover:bg-white/5",
  "ghost-dark": "border border-ink/15 text-ink hover:border-ink/40 hover:bg-ink/[0.03]",
};

export const buttonBase =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-medium transition-all duration-300";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = true,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`${buttonBase} ${buttonStyles[variant]} ${className}`}
    >
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />}
    </Link>
  );
}
