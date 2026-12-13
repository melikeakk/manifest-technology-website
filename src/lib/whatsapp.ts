import { siteConfig } from "@/config/site";

/** Yapılandırılmış WhatsApp numarası (yalnızca rakam) veya null. */
export function whatsappNumber() {
  const n = (siteConfig.contact.whatsapp ?? "").replace(/\D/g, "");
  return n || null;
}

/** wa.me bağlantısı; mesaj encodeURIComponent ile kodlanır. */
export function whatsappHref(text?: string) {
  const n = whatsappNumber();
  if (!n) return null;
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/** 905521070570 → +90 552 107 05 70 */
export function formatWhatsappNumber(n: string | null = whatsappNumber()) {
  if (!n) return "";
  const m = n.match(/^90(\d{3})(\d{3})(\d{2})(\d{2})$/);
  return m ? `+90 ${m[1]} ${m[2]} ${m[3]} ${m[4]}` : `+${n}`;
}
