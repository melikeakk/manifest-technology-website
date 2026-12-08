"use client";

import Link from "next/link";
import { useState } from "react";
import { AlertTriangle, CheckCircle2, Loader2, Send } from "lucide-react";
import { routes } from "@/config/navigation";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success" }
  | { kind: "not-configured"; message: string }
  | { kind: "error"; message: string };

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[15px] text-ink placeholder:text-slate-text/50 transition focus:border-electric-500 focus:ring-4 focus:ring-electric-500/10 focus:outline-none";

export function ContactForm({ serviceOptions, configured }: { serviceOptions: string[]; configured: boolean }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: fd.get("name"),
      company: fd.get("company"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      service: fd.get("service"),
      message: fd.get("message"),
      consent: fd.get("consent") === "on",
      website: fd.get("website"),
    };
    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus({ kind: "success" });
        form.reset();
        return;
      }
      if (res.status === 422 && json.errors) {
        setErrors(json.errors);
        setStatus({ kind: "idle" });
        return;
      }
      if (json.code === "NOT_CONFIGURED") {
        setStatus({ kind: "not-configured", message: json.error });
        return;
      }
      setStatus({ kind: "error", message: json.error ?? "Beklenmeyen bir hata oluştu." });
    } catch {
      setStatus({ kind: "error", message: "Bağlantı kurulamadı. Lütfen internet bağlantınızı kontrol edip tekrar deneyin." });
    }
  }

  if (status.kind === "success") {
    return (
      <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-10 text-center">
        <CheckCircle2 className="mx-auto size-10 text-emerald-600" aria-hidden />
        <p className="mt-5 text-xl font-semibold text-ink">Mesajınız bize ulaştı.</p>
        <p className="mt-2 text-slate-text">Talebinizi inceleyip en kısa sürede size dönüş yapacağız.</p>
        <button onClick={() => setStatus({ kind: "idle" })} className="mt-6 text-sm font-medium text-electric-600 underline underline-offset-4">
          Yeni bir mesaj gönderin
        </button>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-[13px] text-red-600">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {!configured && (
        <div role="note" className="flex gap-3 rounded-xl border border-amber-300/70 bg-amber-50 p-4 text-[14px] leading-relaxed text-amber-950">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-600" aria-hidden />
          <p>
            <b>Yapılandırma bekleniyor:</b> İletişim formu henüz bir e-posta servisine veya backend&apos;e bağlanmadı. Bu
            durumda gönderilen mesajlar iletilmez.
          </p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-[14px] font-medium text-ink">Ad Soyad *</label>
          <input id="name" name="name" autoComplete="name" required className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="company" className="mb-2 block text-[14px] font-medium text-ink">Şirket</label>
          <input id="company" name="company" autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-[14px] font-medium text-ink">E-posta *</label>
          <input id="email" name="email" type="email" autoComplete="email" required className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-[14px] font-medium text-ink">Telefon</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} />
          {err("phone")}
        </div>
      </div>

      <div>
        <label htmlFor="service" className="mb-2 block text-[14px] font-medium text-ink">İlgilendiğiniz hizmet</label>
        <select id="service" name="service" defaultValue="" className={`${field} appearance-none`}>
          <option value="">Seçiniz</option>
          {serviceOptions.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        {err("service")}
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-[14px] font-medium text-ink">Proje açıklaması *</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="Projenizden, ihtiyacınızdan ve beklentilerinizden kısaca bahsedin."
          className={`${field} resize-y`}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {err("message")}
      </div>

      {/* honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Web sitesi</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3 text-[14px] leading-relaxed text-slate-text">
          <input type="checkbox" name="consent" className="mt-1 size-4 shrink-0 accent-electric-500" aria-invalid={!!errors.consent} />
          <span>
            Kişisel verilerimin talebime dönüş yapılması amacıyla işlenmesine ilişkin{" "}
            <Link href={routes.kvkk} target="_blank" className="text-electric-600 underline underline-offset-4">KVKK Aydınlatma Metni</Link>
            &apos;ni okudum. *
          </span>
        </label>
        {err("consent")}
      </div>

      {(status.kind === "not-configured" || status.kind === "error") && (
        <div role="alert" className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-[14px] text-red-900">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-red-600" aria-hidden />
          <p>{status.message}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-electric-500 px-7 py-4 text-[15px] font-medium text-white transition hover:bg-electric-600 disabled:opacity-60 sm:w-auto"
      >
        {status.kind === "sending" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden /> Gönderiliyor
          </>
        ) : (
          <>
            Projenizi Gönderin <Send className="size-4" aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}
