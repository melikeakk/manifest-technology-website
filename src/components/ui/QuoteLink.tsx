"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";
import { quoteHref } from "@/lib/quote/options";
import { rememberQuoteOrigin } from "@/lib/quote/origin";

/** "Teklif Al" bağlantısı: hizmeti önceden seçer, kaynağı iletir ve tıklamayı ölçer. */
export function QuoteLink({
  service,
  source,
  className,
  children,
  ariaLabel,
}: {
  service?: string;
  source: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  return (
    <Link
      href={quoteHref(service, source)}
      className={className}
      aria-label={ariaLabel}
      onClick={() => {
        rememberQuoteOrigin();
        trackEvent("quote_cta_click", { service, cta_location: source });
      }}
    >
      {children}
    </Link>
  );
}
