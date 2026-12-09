"use client";

import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { QuoteLink } from "./QuoteLink";
import { buttonBase, buttonStyles, type Variant } from "./ButtonLink";

/** ButtonLink görünümünde, ölçümlü "Teklif Al" butonu. */
export function QuoteButton({
  service,
  source,
  children = "Teklif Al",
  variant = "primary",
  className = "",
}: {
  service?: string;
  source: string;
  children?: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <QuoteLink service={service} source={source} className={`${buttonBase} ${buttonStyles[variant]} ${className}`}>
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
    </QuoteLink>
  );
}
