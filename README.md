# 11 Muselum — Türk Mevzuatı Asistanı

Türk hukuku sorularına kanun ve madde numarası vererek sade Türkçe yanıt üreten sohbet uygulaması. UDF, PDF, DOCX ve görsel okur, sesle soru alır. Yanıtlar bilgi amaçlıdır, avukat görüşünün yerini tutmaz.

**Teknoloji:** Next.js, Google Gemini, Supabase (üyelik), Stripe (abonelik).

## Çalıştırma

```bash
npm install
cp .env.example .env.local   # en az GEMINI_API_KEY
npm run dev                  # http://localhost:3000
npm test
npm run build
```

## Ortam değişkenleri

| Değişken | Ne zaman gerekir |
|---|---|
| `GEMINI_API_KEY` | Her zaman |
| `NEXT_PUBLIC_SITE_URL` | Her zaman |
| `GEMINI_MODEL` | İsteğe bağlı |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Üyelik |
| `SUPABASE_SERVICE_ROLE_KEY` | Ödeme bildirimi (webhook) |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PLUS_PRICE_ID` | Ödeme |

## Kurulum

- **Supabase:** `supabase/schema.sql` dosyasını SQL Editor'de çalıştır. Tabloları, satır düzeyi güvenliği ve yeni üyeye profil açan tetikleyiciyi kurar.
- **Stripe:** Tekrarlayan bir ürün aç, fiyat kimliğini `STRIPE_PLUS_PRICE_ID` yap. Webhook adresi `/api/odeme/webhook`; olaylar: `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_failed`.

## Notlar

- Sohbetler yalnız kullanıcının tarayıcısında durur, sunucuda tutulmaz.
- Eklenen belge ve sorular yanıt için Google Gemini'ye gider.

---
Created by [11Hopem](https://11hopem.com) · Copyright (c) 2026 11Hopem. Tüm hakları saklıdır.
