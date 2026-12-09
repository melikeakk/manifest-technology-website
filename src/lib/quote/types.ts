export interface QuoteInput {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string; // hizmet slug'ı
  budget: string;
  timeline: string;
  message: string;
  kvkkConsent: boolean;
  /** Formun açıldığı kaynak (ör. "hizmet:ozel-yazilim-gelistirme", "anasayfa-hero"). */
  source: string;
  /** Formun bulunduğu / yönlendiren sayfa yolu. */
  pagePath: string;
}

/** Sunucuda zenginleştirilmiş, kalıcı kayda veya bildirime hazır talep. */
export interface QuoteRequest extends QuoteInput {
  id: string;
  serviceLabel: string;
  budgetLabel: string;
  timelineLabel: string;
  submittedAt: string; // ISO 8601
  kvkkConsentAt: string; // ISO 8601
  kvkkConsentText: string;
  userAgent: string;
}

export type FieldErrors = Partial<Record<keyof QuoteInput, string>>;
