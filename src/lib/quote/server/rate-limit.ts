import "server-only";

/**
 * Basit kayan pencere hız sınırlayıcı (IP başına).
 * Not: Vercel'de bellek her sunucu örneğine özeldir; tek başına güçlü bir koruma değil, ilk savunma hattıdır.
 * Trafik arttığında bu arayüz korunarak Upstash Redis / Vercel KV gibi paylaşımlı bir depoya taşınabilir.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

export function checkRateLimit(key: string, now = Date.now()) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    const retryAfter = Math.ceil((WINDOW_MS - (now - recent[0])) / 1000);
    return { allowed: false as const, retryAfter };
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  }
  return { allowed: true as const, retryAfter: 0 };
}

export function clientIp(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] || req.headers.get("x-real-ip") || "unknown").trim();
}
