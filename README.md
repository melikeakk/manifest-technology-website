# Manifest Technology — Kurumsal Web Sitesi

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide

## Komutlar

```bash
npm install          # bağımlılıklar
npm run dev          # http://localhost:3000
npm run typecheck    # TypeScript kontrolü
npm run lint         # ESLint
npm run build        # üretim derlemesi
npm run check        # typecheck + lint + build
```

## Düzenlenecek dosyalar

- `src/config/site.ts` — iletişim bilgileri, sosyal medya, kurucu, resmi unvan, program/tanınırlık
- `src/content/` — hizmetler (teklif formundaki adlar: `quoteLabel`), projeler, teknolojiler, süreç
- `src/lib/quote/options.ts` — bütçe aralıkları, başlangıç zamanı seçenekleri, başarı mesajı
- `.env.example` — tüm ortam değişkenleri ve açıklamaları

## Teklif talebi sistemi

```
Teklif Al butonu (QuoteLink) ─► /iletisim?hizmet=<slug>&kaynak=<yer>#teklif-formu
QuoteForm (istemci doğrulama) ─► POST /api/quote
  ├─ hız sınırı (IP başına 10 dk'da 5 istek)
  ├─ sunucu doğrulaması (src/lib/quote/validation.ts — istemciyle ortak)
  ├─ spam kontrolü: bal küpü alanı, doldurma süresi, köken (Origin) kontrolü, bağlantı yoğunluğu
  └─ submitQuote ─► quoteRepository.save()  (şimdilik boş; ileride veritabanı)
                 ─► Resend e-postası (zorunlu kanal, yapılandırıldıysa)
                 ─► Webhook (isteğe bağlı)
```

- Başarı mesajı **yalnızca** bildirim gerçekten iletildiyse gösterilir.
- Hiçbir bildirim kanalı yapılandırılmamışsa API `503 NOT_CONFIGURED` döner ve form bunu açıkça yazar.
- E-postada; tüm form alanları, talep numarası, kaynak, sayfa, gönderim zamanı ve KVKK onayı (zamanı ve metni) yer alır.
- İleride talepleri yönetmek için `src/lib/quote/server/repository.ts` içindeki `QuoteRepository` arayüzünü
  uygulayan bir depo (Neon/Postgres, Supabase, Airtable vb.) yazmak yeterlidir.
- Hız sınırı sunucu belleğindedir (Vercel'de örnek başına). Yoğun trafikte `rate-limit.ts` paylaşımlı bir depoya taşınabilir.

## Ölçüm (GA4)

`NEXT_PUBLIC_GA_ID` tanımlıysa ve ziyaretçi **analiz çerezlerine onay verirse** yüklenir. Gönderilen olaylar:

| Olay | Ne zaman |
| --- | --- |
| `page_view` | Her sayfa görüntüleme (istemci tarafı gezinme dahil) |
| `quote_cta_click` | Herhangi bir "Teklif Al" butonuna tıklama (`service`, `cta_location`) |
| `quote_form_open` | Teklif formu açıldığında (`service`, `source`) |
| `quote_form_submit` + `generate_lead` | Talep başarıyla iletildiğinde (`service`, `source`, `budget`, `timeline`) |
