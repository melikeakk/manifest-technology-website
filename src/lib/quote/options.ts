/**
 * Teklif formu seçenekleri — hem istemci hem sunucu tarafında kullanılır (gizli bilgi içermez).
 */
import { services } from "@/content/services";

export const QUOTE_SUCCESS_MESSAGE =
  "Teklif talebiniz başarıyla alındı. Ekibimiz talebinizi inceleyerek sizinle iletişime geçecektir.";

export const serviceChoices = services.map((s) => ({ value: s.slug, label: s.quoteLabel }));

export const budgetOptions = [
  { value: "50k-alti", label: "50.000 TL'den az" },
  { value: "50k-150k", label: "50.000 – 150.000 TL" },
  { value: "150k-500k", label: "150.000 – 500.000 TL" },
  { value: "500k-ustu", label: "500.000 TL ve üzeri" },
  { value: "belirsiz", label: "Henüz belirlenmedi" },
] as const;

export const timelineOptions = [
  { value: "hemen", label: "Hemen başlamak istiyoruz" },
  { value: "1-ay", label: "1 ay içinde" },
  { value: "1-3-ay", label: "1 – 3 ay içinde" },
  { value: "3-ay-sonra", label: "3 aydan sonra" },
  { value: "belirsiz", label: "Henüz belli değil" },
] as const;

export const labelOf = (list: readonly { value: string; label: string }[], v: string) =>
  list.find((o) => o.value === v)?.label ?? "";

/** Teklif formuna, hizmet önceden seçili ve kaynak bilgisiyle bağlantı üretir. */
export function quoteHref(serviceSlug?: string, source?: string) {
  const q = new URLSearchParams();
  if (serviceSlug) q.set("hizmet", serviceSlug);
  if (source) q.set("kaynak", source);
  const qs = q.toString();
  return `/iletisim${qs ? `?${qs}` : ""}#teklif-formu`;
}
