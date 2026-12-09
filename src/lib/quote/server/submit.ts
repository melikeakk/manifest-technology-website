import "server-only";
import { budgetOptions, labelOf, serviceChoices, timelineOptions } from "../options";
import type { QuoteInput, QuoteRequest } from "../types";
import { quoteDeliveryConfig } from "./config";
import { notifyViaResend } from "./notifiers/resend";
import { notifyViaWebhook } from "./notifiers/webhook";
import { quoteRepository } from "./repository";

export const KVKK_CONSENT_TEXT =
  "Kişisel verilerimin teklif talebime dönüş yapılması amacıyla işlenmesine ilişkin KVKK Aydınlatma Metni'ni okudum.";

function newQuoteId(now: Date) {
  const d = now.toISOString().slice(0, 10).replace(/-/g, "");
  const rand = crypto.randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase();
  return `MT-${d}-${rand}`;
}

export type SubmitResult =
  | { ok: true; id: string }
  | { ok: false; code: "NOT_CONFIGURED" | "DELIVERY_FAILED" };

/** Talebi zenginleştirir, depolar (yapılandırıldıysa) ve bildirim kanallarına iletir. */
export async function submitQuote(input: QuoteInput, meta: { userAgent: string }): Promise<SubmitResult> {
  const cfg = quoteDeliveryConfig();
  if (!cfg.any) return { ok: false, code: "NOT_CONFIGURED" };

  const now = new Date();
  const quote: QuoteRequest = {
    ...input,
    id: newQuoteId(now),
    serviceLabel: labelOf(serviceChoices, input.service),
    budgetLabel: labelOf(budgetOptions, input.budget),
    timelineLabel: labelOf(timelineOptions, input.timeline),
    submittedAt: now.toISOString(),
    kvkkConsentAt: now.toISOString(),
    kvkkConsentText: KVKK_CONSENT_TEXT,
    userAgent: meta.userAgent.slice(0, 300),
  };

  await quoteRepository.save(quote).catch((err) => console.error("[quote] Depo hatası", err));

  const deliveries: Promise<boolean>[] = [];
  if (cfg.resendReady) deliveries.push(notifyViaResend(quote, cfg.resend));
  if (cfg.webhookReady) deliveries.push(notifyViaWebhook(quote, cfg.webhookUrl));
  const results = await Promise.all(deliveries);

  // Başarı yalnızca en az bir kanal talebi gerçekten teslim aldıysa bildirilir.
  // Resend yapılandırılmışsa, yönetim e-postasının gitmesi zorunludur.
  const delivered = cfg.resendReady ? results[0] : results.some(Boolean);
  return delivered ? { ok: true, id: quote.id } : { ok: false, code: "DELIVERY_FAILED" };
}
