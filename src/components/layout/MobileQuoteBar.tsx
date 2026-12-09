"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { routes } from "@/config/navigation";
import { services } from "@/content/services";
import { QuoteLink } from "@/components/ui/QuoteLink";

/** Mobilde sayfa kaydırıldığında beliren sabit "Teklif Al" butonu. Teklif sayfasında gösterilmez. */
export function MobileQuoteBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname.startsWith(routes.contact)) return null;

  const serviceSlug = pathname.startsWith(`${routes.services}/`) ? pathname.split("/")[2] : undefined;
  const service = services.some((s) => s.slug === serviceSlug) ? serviceSlug : undefined;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl transition-transform duration-500 lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <QuoteLink
        service={service}
        source={`mobil-sabit:${pathname}`}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-electric-500 py-3.5 text-[15px] font-medium text-white"
      >
        Teklif Al <ArrowRight className="size-4" aria-hidden />
      </QuoteLink>
    </div>
  );
}
