import "server-only";
import type { QuoteRequest } from "../../types";
import { quoteEmailHtml, quoteEmailSubject, quoteEmailText } from "../email-template";

/** Resend REST API ile yönetim bildirimi (ek paket gerektirmez). */
export async function notifyViaResend(q: QuoteRequest, cfg: { apiKey: string; to: string[]; from: string }) {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": q.id,
      },
      body: JSON.stringify({
        from: cfg.from,
        to: cfg.to,
        reply_to: q.email,
        subject: quoteEmailSubject(q),
        html: quoteEmailHtml(q),
        text: quoteEmailText(q),
        tags: [{ name: "type", value: "quote_request" }],
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[quote] Resend hata", res.status, (await res.text().catch(() => "")).slice(0, 300));
      return false;
    }
    return true;
  } catch (err) {
    console.error("[quote] Resend istek hatası", err);
    return false;
  }
}
