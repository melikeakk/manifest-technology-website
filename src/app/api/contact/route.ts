import { NextResponse } from "next/server";
import { contactDeliveryConfigured, validateContact, type ContactPayload } from "@/lib/contact";

export const runtime = "nodejs";

/** Formun yapılandırma durumunu bildirir (gizli bilgi döndürmez). */
export async function GET() {
  return NextResponse.json({ configured: contactDeliveryConfigured().any });
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Geçersiz istek." }, { status: 400 });
  }

  // Bot tuzağı (honeypot): gerçek kullanıcılar bu alanı görmez.
  if (body && typeof body === "object" && (body as Record<string, unknown>).website) {
    return NextResponse.json({ ok: true });
  }

  const result = validateContact(body);
  if (!result.ok) {
    return NextResponse.json({ ok: false, errors: result.errors }, { status: 422 });
  }

  const cfg = contactDeliveryConfigured();
  if (!cfg.any) {
    return NextResponse.json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        error: "İletişim formu henüz bir e-posta servisine veya backend'e bağlanmadı. Mesajınız gönderilmedi.",
      },
      { status: 503 },
    );
  }

  const data = result.data;
  const deliveries: Promise<boolean>[] = [];
  if (cfg.resend) deliveries.push(sendWithResend(data));
  if (cfg.webhook) deliveries.push(sendToWebhook(data));
  const outcomes = await Promise.all(deliveries);

  if (!outcomes.some(Boolean)) {
    return NextResponse.json(
      { ok: false, code: "DELIVERY_FAILED", error: "Mesajınız şu anda iletilemedi. Lütfen daha sonra tekrar deneyin." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

async function sendWithResend(d: ContactPayload) {
  const rows = [
    ["Ad Soyad", d.name],
    ["Şirket", d.company || "—"],
    ["E-posta", d.email],
    ["Telefon", d.phone || "—"],
    ["İlgilenilen hizmet", d.service || "—"],
  ];
  const html = `<h2>Yeni proje talebi</h2><table>${rows
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0"><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table><h3>Proje açıklaması</h3><p style="white-space:pre-wrap">${escapeHtml(d.message)}</p>`;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL,
        to: [process.env.CONTACT_TO_EMAIL],
        reply_to: d.email,
        subject: `Yeni proje talebi — ${d.name}${d.company ? ` (${d.company})` : ""}`,
        html,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function sendToWebhook(d: ContactPayload) {
  try {
    const res = await fetch(process.env.CONTACT_WEBHOOK_URL!, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source: "manifest-technology-website", submittedAt: new Date().toISOString(), ...d }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
