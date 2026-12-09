import "server-only";
import type { QuoteRequest } from "../../types";

/** İsteğe bağlı: talebi JSON olarak Make / n8n / Zapier / kendi backend'inize iletir. */
export async function notifyViaWebhook(q: QuoteRequest, url: string) {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "quote_request", site: "manifest-technology-website", ...q }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error("[quote] Webhook hata", res.status);
    return res.ok;
  } catch (err) {
    console.error("[quote] Webhook istek hatası", err);
    return false;
  }
}
