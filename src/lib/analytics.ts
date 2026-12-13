/**
 * İstemci tarafı ölçüm yardımcıları.
 * window.gtag yalnızca kullanıcı analiz çerezlerine onay verdikten sonra tanımlanır (bkz. components/consent/Analytics.tsx);
 * onay yoksa bu fonksiyonlar hiçbir şey yapmaz.
 */
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | "quote_cta_click" // Bir "Teklif Al" butonuna tıklandı
  | "quote_form_open" // Teklif formu görüntülendi
  | "quote_form_submit" // Teklif formu başarıyla gönderildi
  | "whatsapp_click"; // Bir WhatsApp bağlantısına tıklandı

export function trackEvent(name: AnalyticsEventName, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined") return;
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== ""));
  if (typeof window.gtag === "function") {
    window.gtag("event", name, clean);
    // GA4'ün önerilen potansiyel müşteri olayı (Key event olarak işaretlenebilir)
    if (name === "quote_form_submit") window.gtag("event", "generate_lead", clean);
  }
  if (name === "quote_form_submit" && typeof window.fbq === "function") {
    window.fbq("track", "Lead", { content_name: clean.service });
  }
}
