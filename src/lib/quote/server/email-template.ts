import "server-only";
import type { QuoteRequest } from "../types";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const fmtDate = (iso: string) =>
  new Intl.DateTimeFormat("tr-TR", { dateStyle: "long", timeStyle: "medium", timeZone: "Europe/Istanbul" }).format(new Date(iso));

export function quoteRows(q: QuoteRequest): [string, string][] {
  return [
    ["Talep No", q.id],
    ["Ad Soyad", q.name],
    ["Şirket / Kurum", q.company || "—"],
    ["E-posta", q.email],
    ["Telefon", q.phone || "—"],
    ["Talep edilen hizmet", q.serviceLabel],
    ["Proje bütçesi", q.budgetLabel || "Belirtilmedi"],
    ["Tahmini başlangıç", q.timelineLabel || "Belirtilmedi"],
    ["Kaynak", q.source || "doğrudan"],
    ["Sayfa", q.pagePath || "—"],
    ["Gönderim zamanı", `${fmtDate(q.submittedAt)} (TSİ) · ${q.submittedAt}`],
    ["KVKK onayı", `Evet — ${fmtDate(q.kvkkConsentAt)} (TSİ)`],
    ["Onay metni", q.kvkkConsentText],
    ["Tarayıcı", q.userAgent || "—"],
  ];
}

export function quoteEmailSubject(q: QuoteRequest) {
  return `Yeni teklif talebi: ${q.serviceLabel} — ${q.name}${q.company ? ` (${q.company})` : ""}`;
}

export function quoteEmailHtml(q: QuoteRequest) {
  const rows = quoteRows(q)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 16px 8px 0;color:#4a5168;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:8px 0;color:#0d1226">${esc(v)}</td></tr>`,
    )
    .join("");
  return `<!doctype html><html lang="tr"><body style="margin:0;background:#f4f5f8;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:640px;margin:0 auto;padding:32px 20px">
  <div style="background:#0a1230;color:#fff;border-radius:14px 14px 0 0;padding:24px 28px">
    <div style="font-size:12px;letter-spacing:2px;opacity:.6">MANIFEST TECHNOLOGY</div>
    <div style="font-size:22px;font-weight:bold;margin-top:6px">Yeni teklif talebi</div>
  </div>
  <div style="background:#fff;border:1px solid #e3e6ee;border-top:0;border-radius:0 0 14px 14px;padding:24px 28px">
    <table style="width:100%;border-collapse:collapse;font-size:14px">${rows}</table>
    <h3 style="margin:28px 0 8px;font-size:15px;color:#0d1226">Proje açıklaması ve ihtiyaçlar</h3>
    <div style="white-space:pre-wrap;font-size:14px;line-height:1.6;color:#0d1226;background:#f4f5f8;border-radius:10px;padding:16px">${esc(q.message)}</div>
    <p style="margin-top:24px;font-size:12px;color:#4a5168">Bu e-postayı yanıtladığınızda yanıtınız doğrudan müşteriye (${esc(q.email)}) gider.</p>
  </div>
</div></body></html>`;
}

export function quoteEmailText(q: QuoteRequest) {
  return `${quoteRows(q)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n")}\n\nProje açıklaması:\n${q.message}`;
}
