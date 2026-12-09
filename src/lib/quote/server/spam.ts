import "server-only";

const MIN_FILL_MS = 3_000; // 3 saniyeden kısa sürede doldurulan formlar bot kabul edilir
const MAX_FILL_MS = 24 * 60 * 60 * 1000;

export type SpamVerdict = "ok" | "honeypot" | "too-fast" | "stale" | "bad-origin" | "link-spam";

export function inspectSpam(req: Request, body: Record<string, unknown>, message: string): SpamVerdict {
  // 1) Farklı bir siteden gönderim
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return "bad-origin";
    } catch {
      return "bad-origin";
    }
  }
  // 2) Görünmez bal küpü alanı
  if (typeof body.website === "string" && body.website.trim() !== "") return "honeypot";
  // 3) Doldurma süresi
  const started = Number(body.startedAt);
  if (!Number.isFinite(started)) return "too-fast";
  const elapsed = Date.now() - started;
  if (elapsed < MIN_FILL_MS) return "too-fast";
  if (elapsed > MAX_FILL_MS) return "stale";
  // 4) Aşırı bağlantı içeren mesaj
  if ((message.match(/https?:\/\//gi) ?? []).length > 5) return "link-spam";
  return "ok";
}
