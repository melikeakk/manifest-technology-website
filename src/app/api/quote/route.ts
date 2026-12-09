import { NextResponse } from "next/server";
import { validateQuote } from "@/lib/quote/validation";
import { quoteDeliveryConfig } from "@/lib/quote/server/config";
import { checkRateLimit, clientIp } from "@/lib/quote/server/rate-limit";
import { inspectSpam } from "@/lib/quote/server/spam";
import { submitQuote } from "@/lib/quote/server/submit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (body: unknown, status = 200, headers?: Record<string, string>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

/** Formun yapılandırma durumunu bildirir. Hiçbir gizli değer döndürmez. */
export async function GET() {
  return json({ configured: quoteDeliveryConfig().any });
}

export async function POST(req: Request) {
  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return json({ ok: false, error: "Geçersiz istek." }, 415);
  }
  const raw = await req.text();
  if (raw.length > 20_000) return json({ ok: false, error: "İstek çok büyük." }, 413);

  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
    body = parsed;
  } catch {
    return json({ ok: false, error: "Geçersiz istek." }, 400);
  }

  const limit = checkRateLimit(clientIp(req));
  if (!limit.allowed) {
    return json(
      { ok: false, code: "RATE_LIMITED", error: "Kısa süre içinde çok fazla talep gönderildi. Lütfen birkaç dakika sonra tekrar deneyin." },
      429,
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  const result = validateQuote(body);
  if (!result.ok) return json({ ok: false, code: "VALIDATION", errors: result.errors }, 422);

  const verdict = inspectSpam(req, body, result.data.message);
  if (verdict === "honeypot") {
    // Botlara hata ipucu verilmez; hiçbir bildirim gönderilmez.
    return json({ ok: true, id: null });
  }
  if (verdict !== "ok") {
    return json(
      { ok: false, code: "SPAM_SUSPECTED", error: "Talebiniz doğrulanamadı. Lütfen sayfayı yenileyip formu yeniden gönderin." },
      400,
    );
  }

  const outcome = await submitQuote(result.data, { userAgent: req.headers.get("user-agent") ?? "" });
  if (!outcome.ok && outcome.code === "NOT_CONFIGURED") {
    return json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        error: "Teklif sistemi henüz e-posta servisine bağlanmadı. Talebiniz iletilmedi; lütfen daha sonra tekrar deneyin.",
      },
      503,
    );
  }
  if (!outcome.ok) {
    return json(
      { ok: false, code: "DELIVERY_FAILED", error: "Talebiniz şu anda iletilemedi. Lütfen birkaç dakika sonra tekrar deneyin." },
      502,
    );
  }
  return json({ ok: true, id: outcome.id });
}
