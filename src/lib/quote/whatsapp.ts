import { budgetOptions, labelOf, serviceChoices, timelineOptions } from "./options";
import type { QuoteInput } from "./types";

/** WhatsApp mesajına girecek form bilgileri (KVKK onayı ve teknik alanlar bilerek dışarıda bırakılır). */
export type WhatsAppQuoteDetails = Pick<
  QuoteInput,
  "name" | "phone" | "email" | "service" | "budget" | "timeline" | "message"
> & { id: string | null };

/** Çok uzun açıklamalar bağlantıyı kullanılamaz hâle getirmesin diye kısaltılır. */
const MAX_MESSAGE_CHARS = 1000;

export function buildWhatsAppText(d: WhatsAppQuoteDetails): string {
  const description = d.message.trim();
  const shortDescription =
    description.length > MAX_MESSAGE_CHARS ? `${description.slice(0, MAX_MESSAGE_CHARS).trimEnd()}…` : description;

  const lines: [string, string][] = [
    ["Talep No", d.id ?? ""],
    ["Ad Soyad", d.name],
    ["Telefon", d.phone],
    ["E-posta", d.email],
    ["Talep edilen hizmet", labelOf(serviceChoices, d.service)],
    ["Bütçe", labelOf(budgetOptions, d.budget)],
    ["Zamanlama", labelOf(timelineOptions, d.timeline)],
  ];

  const parts = [
    "Merhaba, Manifest Technology web sitesinden teklif talebi gönderdim.",
    "",
    ...lines.filter(([, v]) => v.trim() !== "").map(([k, v]) => `${k}: ${v.trim()}`),
  ];
  if (shortDescription) parts.push("", "Proje açıklaması:", shortDescription);
  return parts.join("\n");
}

/** wa.me bağlantısı: numara yalnızca rakam, mesaj encodeURIComponent ile kodlanır. */
export function buildWhatsAppUrl(phoneNumber: string, d: WhatsAppQuoteDetails): string {
  const digits = phoneNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(buildWhatsAppText(d))}`;
}
