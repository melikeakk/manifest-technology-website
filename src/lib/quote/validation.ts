import { budgetOptions, serviceChoices, timelineOptions } from "./options";
import type { FieldErrors, QuoteInput } from "./types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d\s()-]{7,20}$/;

/** İstemci ve sunucuda aynı kurallarla çalışan doğrulama. */
export function validateQuote(input: unknown): { ok: true; data: QuoteInput } | { ok: false; errors: FieldErrors } {
  const src = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const str = (k: string, max: number) =>
    typeof src[k] === "string" ? (src[k] as string).replace(/\u0000/g, "").trim().slice(0, max) : "";

  const data: QuoteInput = {
    name: str("name", 120),
    company: str("company", 160),
    email: str("email", 200).toLowerCase(),
    phone: str("phone", 40),
    service: str("service", 120),
    budget: str("budget", 40),
    timeline: str("timeline", 40),
    message: str("message", 5000),
    kvkkConsent: src.kvkkConsent === true,
    source: str("source", 120).replace(/[^\w:./-]/g, ""),
    pagePath: str("pagePath", 300).replace(/[^\w:./?=&#%-]/g, ""),
  };

  const errors: FieldErrors = {};
  if (data.name.length < 2) errors.name = "Lütfen adınızı ve soyadınızı girin.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Geçerli bir e-posta adresi girin.";
  if (data.phone && !PHONE_RE.test(data.phone)) errors.phone = "Geçerli bir telefon numarası girin.";
  if (!serviceChoices.some((s) => s.value === data.service)) errors.service = "Lütfen talep ettiğiniz hizmeti seçin.";
  if (data.budget && !budgetOptions.some((o) => o.value === data.budget)) errors.budget = "Lütfen listeden bir bütçe aralığı seçin.";
  if (data.timeline && !timelineOptions.some((o) => o.value === data.timeline)) errors.timeline = "Lütfen listeden bir zaman seçin.";
  if (data.message.length < 20) errors.message = "Proje açıklaması en az 20 karakter olmalıdır.";
  if (!data.kvkkConsent) errors.kvkkConsent = "Devam etmek için KVKK Aydınlatma Metni'ni okuduğunuzu onaylayın.";

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}
