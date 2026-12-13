"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, ChevronDown, Loader2, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { routes } from "@/config/navigation";
import { trackEvent } from "@/lib/analytics";
import {
  QUOTE_SUCCESS_MESSAGE,
  budgetOptions,
  serviceChoices,
  timelineOptions,
} from "@/lib/quote/options";
import { validateQuote } from "@/lib/quote/validation";
import { readQuoteOrigin } from "@/lib/quote/origin";
import { buildWhatsAppUrl, type WhatsAppQuoteDetails } from "@/lib/quote/whatsapp";
import { siteConfig } from "@/config/site";
import type { FieldErrors } from "@/lib/quote/types";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success"; id: string | null; details: WhatsAppQuoteDetails }
  | { kind: "failed"; message: string };

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[15px] text-ink placeholder:text-slate-text/50 transition focus:border-electric-500 focus:ring-4 focus:ring-electric-500/10 focus:outline-none aria-[invalid=true]:border-red-400";
const label = "mb-2 block text-[14px] font-medium text-ink";

const validService = (v: string | null) => (v && serviceChoices.some((s) => s.value === v) ? v : "");

export function QuoteForm({ configured }: { configured: boolean }) {
  const params = useSearchParams();
  const paramService = validService(params.get("hizmet"));
  const source = (params.get("kaynak") || "dogrudan").replace(/[^\w:./-]/g, "").slice(0, 120);

  const [service, setService] = useState(paramService);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const startedAt = useRef<number>(0);
  const pagePath = useRef<string>(routes.contact);
  const openTracked = useRef<string | null>(null);

  // Başka bir "Teklif Al" bağlantısıyla gelindiğinde seçimi güncelle
  const [lastParam, setLastParam] = useState(paramService);
  if (lastParam !== paramService) {
    setLastParam(paramService);
    if (paramService) setService(paramService);
  }

  useEffect(() => {
    startedAt.current = Date.now();
    pagePath.current = readQuoteOrigin();
  }, [source]);

  // Formun açılmasını ölç (kaynak başına bir kez)
  useEffect(() => {
    const key = `${source}|${paramService}`;
    if (openTracked.current === key) return;
    openTracked.current = key;
    trackEvent("quote_form_open", { service: paramService || undefined, source });
  }, [source, paramService]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? ""),
      company: String(fd.get("company") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      service,
      budget: String(fd.get("budget") ?? ""),
      timeline: String(fd.get("timeline") ?? ""),
      message: String(fd.get("message") ?? ""),
      kvkkConsent: fd.get("kvkkConsent") === "on",
      source,
      pagePath: pagePath.current,
      website: String(fd.get("website") ?? ""),
      startedAt: startedAt.current,
    };

    const local = validateQuote(payload);
    if (!local.ok) {
      setErrors(local.errors);
      focusFirstError(local.errors);
      return;
    }

    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok === true) {
        trackEvent("quote_form_submit", {
          service,
          source,
          budget: payload.budget || undefined,
          timeline: payload.timeline || undefined,
        });
        const id: string | null = data.id ?? null;
        setStatus({
          kind: "success",
          id,
          // WhatsApp mesajı için gönderilen verinin anlık görüntüsü (form sıfırlanmadan önce alınır)
          details: {
            id,
            name: payload.name,
            phone: payload.phone,
            email: payload.email,
            service: payload.service,
            budget: payload.budget,
            timeline: payload.timeline,
            message: payload.message,
          },
        });
        form.reset();
        setService("");
        window.scrollTo({ top: (document.getElementById("teklif-formu")?.offsetTop ?? 0) - 100, behavior: "smooth" });
        return;
      }
      if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        focusFirstError(data.errors);
        setStatus({ kind: "idle" });
        return;
      }
      setStatus({ kind: "failed", message: data.error ?? "Talebiniz iletilemedi. Lütfen daha sonra tekrar deneyin." });
    } catch {
      setStatus({ kind: "failed", message: "Bağlantı kurulamadı. Lütfen internet bağlantınızı kontrol edip tekrar deneyin." });
    }
  }

  if (status.kind === "success") {
    return (
      <div role="status" aria-live="polite" className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-8 text-center sm:p-10">
        <CheckCircle2 className="mx-auto size-11 text-emerald-600" aria-hidden />
        <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed font-semibold text-ink">{QUOTE_SUCCESS_MESSAGE}</p>
        {status.id && (
          <p className="mt-3 font-mono text-[13px] text-slate-text">
            Talep numaranız: <span className="font-medium whitespace-nowrap text-ink">{status.id}</span>
          </p>
        )}
        {siteConfig.contact.whatsapp && (
          <div className="mt-7 border-t border-emerald-200/80 pt-7">
            <p className="mx-auto max-w-sm text-[14px] leading-relaxed text-slate-text">
              Daha hızlı iletişim için talebinizi WhatsApp üzerinden de iletebilirsiniz.
            </p>
            <a
              href={buildWhatsAppUrl(siteConfig.contact.whatsapp, status.details)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { cta_location: "teklif-basari", service: status.details.service })}
              className="mt-4 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-5 py-4 text-[14.5px] leading-tight font-semibold sm:px-7 sm:text-[15px] text-[#063b1c] shadow-[0_10px_30px_-12px_rgba(37,211,102,0.8)] transition hover:bg-[#1ebe5b] focus-visible:outline-[#128C7E] sm:w-auto"
            >
              <FaWhatsapp className="size-5 shrink-0" aria-hidden />
              WhatsApp Üzerinden İletişime Geç
              <span className="sr-only"> (yeni sekmede açılır)</span>
            </a>
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            startedAt.current = Date.now();
            setStatus({ kind: "idle" });
          }}
          className="mt-6 block w-full text-sm font-medium text-electric-600 underline underline-offset-4"
        >
          Yeni bir teklif talebi oluşturun
        </button>
      </div>
    );
  }

  const err = (k: keyof FieldErrors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-[13px] text-red-600">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof FieldErrors) => ({
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {!configured && (
        <div role="note" className="flex gap-3 rounded-xl border border-amber-300/70 bg-amber-50 p-4 text-[14px] leading-relaxed text-amber-950">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-600" aria-hidden />
          <p>
            <b>Yapılandırma bekleniyor:</b> Teklif sistemi henüz e-posta servisine bağlanmadı. Bu durumda gönderilen
            talepler iletilmez.
          </p>
        </div>
      )}

      <div>
        <label htmlFor="service" className={label}>Talep edilen hizmet *</label>
        <div className="relative">
          <select
          id="service"
          name="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={`${field} appearance-none pr-10`}
          required
          {...a11y("service")}
        >
          <option value="">Hizmet seçin</option>
          {serviceChoices.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-slate-text" aria-hidden />
          </div>
        {err("service")}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Ad Soyad *</label>
          <input id="name" name="name" autoComplete="name" required className={field} {...a11y("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="company" className={label}>Şirket / Kurum</label>
          <input id="company" name="company" autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="email" className={label}>E-posta *</label>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" required className={field} {...a11y("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="phone" className={label}>Telefon</label>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className={field} {...a11y("phone")} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="budget" className={label}>Proje bütçesi</label>
          <div className="relative">
          <select id="budget" name="budget" defaultValue="" className={`${field} appearance-none pr-10`} {...a11y("budget")}>
            <option value="">Seçiniz (isteğe bağlı)</option>
            {budgetOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-slate-text" aria-hidden />
          </div>
          {err("budget")}
        </div>
        <div>
          <label htmlFor="timeline" className={label}>Tahmini başlangıç zamanı</label>
          <div className="relative">
          <select id="timeline" name="timeline" defaultValue="" className={`${field} appearance-none pr-10`} {...a11y("timeline")}>
            <option value="">Seçiniz (isteğe bağlı)</option>
            {timelineOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-slate-text" aria-hidden />
          </div>
          {err("timeline")}
        </div>
      </div>

      <div>
        <label htmlFor="message" className={label}>Proje açıklaması ve ihtiyaçlar *</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="Çözmek istediğiniz problemi, beklentilerinizi ve varsa mevcut sistemlerinizi kısaca anlatın."
          className={`${field} resize-y`}
          {...a11y("message")}
        />
        {err("message")}
      </div>

      {/* Bal küpü (honeypot) — gerçek kullanıcılar görmez */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Web sitesi</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3 text-[14px] leading-relaxed text-slate-text">
          <input
            id="kvkkConsent"
            type="checkbox"
            name="kvkkConsent"
            className="mt-1 size-4 shrink-0 accent-electric-500"
            {...a11y("kvkkConsent")}
          />
          <span>
            Kişisel verilerimin teklif talebime dönüş yapılması amacıyla işlenmesine ilişkin{" "}
            <Link href={routes.kvkk} target="_blank" className="text-electric-600 underline underline-offset-4">
              KVKK Aydınlatma Metni
            </Link>
            &apos;ni okudum. *
          </span>
        </label>
        {err("kvkkConsent")}
      </div>

      {status.kind === "failed" && (
        <div role="alert" className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-[14px] text-red-900">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-red-600" aria-hidden />
          <p>{status.message}</p>
        </div>
      )}

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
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
              Teklif Talebini Gönder <Send className="size-4" aria-hidden />
            </>
          )}
        </button>
        <p className="text-[13px] text-slate-text">Ücretsizdir, herhangi bir ödeme veya taahhüt gerektirmez.</p>
      </div>
    </form>
  );
}

function focusFirstError(errors: FieldErrors) {
  const order: (keyof FieldErrors)[] = ["service", "name", "email", "phone", "budget", "timeline", "message", "kvkkConsent"];
  const first = order.find((k) => errors[k]);
  if (first) document.getElementById(first)?.focus();
}
