import "server-only";

/** Teklif bildirim kanallarının yapılandırma durumu. Değerler yalnızca sunucuda okunur. */
export function quoteDeliveryConfig() {
  const resend = {
    apiKey: process.env.RESEND_API_KEY ?? "",
    to: (process.env.QUOTE_NOTIFICATION_EMAIL || process.env.CONTACT_TO_EMAIL || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    from: process.env.QUOTE_FROM_EMAIL || process.env.CONTACT_FROM_EMAIL || "",
  };
  const resendReady = Boolean(resend.apiKey && resend.to.length && resend.from);
  const webhookUrl = process.env.QUOTE_WEBHOOK_URL || process.env.CONTACT_WEBHOOK_URL || "";
  return {
    resend,
    resendReady,
    webhookUrl,
    webhookReady: Boolean(webhookUrl),
    any: resendReady || Boolean(webhookUrl),
  };
}
