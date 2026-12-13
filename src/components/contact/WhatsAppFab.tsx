"use client";

import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa6";
import { trackEvent } from "@/lib/analytics";
import { whatsappHref } from "@/lib/whatsapp";

/** Tüm sayfalarda sağ altta duran WhatsApp butonu. Numara yapılandırılmamışsa görünmez. */
export function WhatsAppFab() {
  const pathname = usePathname();
  const href = whatsappHref("Merhaba, Manifest Technology web sitesinden ulaşıyorum. Bilgi almak istiyorum.");
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp üzerinden bize yazın (yeni sekmede açılır)"
      onClick={() => trackEvent("whatsapp_click", { cta_location: `sabit-buton:${pathname}` })}
      className="group fixed right-4 bottom-[92px] z-[45] flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_12px_32px_-8px_rgba(37,211,102,0.65)] transition-all hover:bg-[#1ebe5b] focus-visible:outline-[#128C7E] sm:right-6 lg:bottom-6"
    >
      <FaWhatsapp className="size-7" aria-hidden />
      <span className="hidden max-w-0 overflow-hidden text-[14px] font-semibold whitespace-nowrap transition-all duration-300 group-hover:max-w-40 group-hover:pr-1 lg:inline">
        WhatsApp ile yazın
      </span>
    </a>
  );
}
