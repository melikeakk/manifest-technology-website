import { services } from "@/content/services";

export const serviceOptions = [...services.map((s) => s.title), "Henüz emin değilim"];

export interface ContactPayload {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  consent: boolean;
}

export function validateContact(input: unknown): { ok: true; data: ContactPayload } | { ok: false; errors: Record<string, string> } {
  const src = (input ?? {}) as Record<string, unknown>;
  const str = (k: string, max: number) => (typeof src[k] === "string" ? (src[k] as string).trim().slice(0, max) : "");
  const data: ContactPayload = {
    name: str("name", 120),
    company: str("company", 160),
    email: str("email", 200),
    phone: str("phone", 40),
    service: str("service", 120),
    message: str("message", 5000),
    consent: src.consent === true,
  };
  const errors: Record<string, string> = {};
  if (data.name.length < 2) errors.name = "Lütfen adınızı ve soyadınızı girin.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) errors.email = "Geçerli bir e-posta adresi girin.";
  if (data.phone && !/^[+\d\s()-]{7,20}$/.test(data.phone)) errors.phone = "Geçerli bir telefon numarası girin.";
  if (data.service && !serviceOptions.includes(data.service)) errors.service = "Lütfen listeden bir hizmet seçin.";
  if (data.message.length < 20) errors.message = "Proje açıklaması en az 20 karakter olmalıdır.";
  if (!data.consent) errors.consent = "Devam etmek için aydınlatma metnini okuduğunuzu onaylayın.";
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

export function contactDeliveryConfigured() {
  const resend = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL);
  const webhook = Boolean(process.env.CONTACT_WEBHOOK_URL);
  return { resend, webhook, any: resend || webhook };
}
