# ⚖️ 11 Muselum (PRO) — Türk Hukuku & Mevzuat Yapay Zekâ Asistanı

![Next.js 16](https://img.shields.io/badge/Next.js-16_App_Router-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-3.6_Flash-4285F4?style=flat-square&logo=google)
![Supabase](https://img.shields.io/badge/Supabase-Auth_%26_Postgres-3ECF8E?style=flat-square&logo=supabase)
![Stripe](https://img.shields.io/badge/Stripe-Subscriptions-635BFF?style=flat-square&logo=stripe)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind-v4-38BDF8?style=flat-square&logo=tailwindcss)

**11 Muselum**, Türkiye Cumhuriyeti mevzuatına (Anayasa, TMK, TBK, TCK, HMK, İİK, İş Kanunu, KVKK vb.) dayalı, sade ve anlaşılır Türkçe cevaplar üreten **üretim seviyesinde (Production-Ready / PRO)** bir yapay zekâ sohbet uygulamasıdır.

Hukukçular, stajyerler, hukuk öğrencileri ve vatandaşlar için kanun maddelerine doğrudan atıfta bulunan, UDF/PDF/DOCX dilekçe ve sözleşme analizleri yapabilen, sesli soru sorma imkânı tanıyan modüler bir mimariye sahiptir.

---

## 🌟 Öne Çıkan Özellikler

- 🤖 **Google Gemini API & Akışlı Yanıt (Streaming):** `@google/genai` ile `gemini-3.6-flash` ve `gemini-1.5-pro` modelleri üzerinden anlık cevabı ekrana yazdırma.
- 📜 **Türk Mevzuatı Odaklı Sistem Yönergesi:** Kanun ve madde numaralı (ör. *TBK m. 112*, *İş Kanunu m. 17*) tutarlı, jargon ağdalığından arındırılmış hukuki analizler.
- 📎 **Çoklu Belge ve Görsel Analizi (Multimodal):**
  - **.udf**: UYAP dokümanları zip içerisinden `content.xml` metni çıkarılarak okunur.
  - **.docx**: Word belgeleri tarayıcı tarafında ayrıştırılır.
  - **.pdf ve Görseller**: Tarayıcıda Base64 biçimine çevrilerek Gemini modeline doğrudan multimodal girdi olarak iletilir.
- 🎙️ **Sesli Soru Sorma (Voice-to-Text):** Tarayıcı mikrofon kaydını anında 16 kHz mono WAV formatına dönüştürüp modele aktarma.
- 🔐 **Supabase Kimlik Doğrulama & RLS:** E-posta/şifre tabanlı güvenli giriş, Row Level Security (RLS) ile korunan kullanıcı profilleri ve abonelik durumu.
- 💳 **Stripe Ödeme & Webhook Entegrasyonu:** Müşteri dostu Stripe Checkout ve abonelik durumunu anında güncelleyen HMAC doğrulamalı Webhook mimarisi.
- 🎨 **Modern ve Esnek Arayüz:** Açık/Koyu tema desteği, sohbet arama/yönetimi, Enter ile gönderme modu, özel sistem talimatı ekleme alanı.
- 🔒 **Gizlilik & Yerel Saklama (Privacy First):** Sohbet verileri istemci tarafında `localStorage` üzerinde saklanır; sunucularda sohbet kaydı tutulmaz.

---

## 🚀 Hızlı Başlangıç

### 1. Gereksinimler
- Node.js `18.x` veya üzeri
- npm veya pnpm / yarn

### 2. Kurulum
```bash
# Depoyu klonlayın ve dizine geçin
cd muselum

# Bağımlılıkları yükleyin
npm install

# Ortam değişkenleri dosyasını kopyalayın
cp .env.example .env.local
```

`.env.local` dosyasını açıp en azından `GEMINI_API_KEY` değerini tanımlayın:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Geliştirme Sunucusunu Başlatma
```bash
npm run dev
```
Tarayıcınızda `http://localhost:3000` adresini açarak uygulamayı test edebilirsiniz.

---

## 🛠️ Veri Tabanı Kurulumu (Supabase)

Projenin Supabase üzerinde tam fonksiyonel (oturum açma, profiller ve abonelikler) çalışabilmesi için:

1. [Supabase Console](https://supabase.com) üzerinde yeni bir proje oluşturun.
2. **SQL Editor** bölümüne gidin.
3. Proje içinde bulunan [`supabase/schema.sql`](./supabase/schema.sql) dosyasındaki tüm kodu kopyalayıp çalıştırın (`Run`).

Bu betik şunları otomatik kuracaktır:
- `public.profiller` tablosu (RLS korumalı)
- `public.abonelikler` tablosu (RLS korumalı)
- `public.odeme_girisimleri` tablosu (RLS korumalı)
- `auth_kullanici_olusunca` tetikleyici fonksiyonu (Yeni kaydolana otomatik profil & ücretsiz paket tanımlar).

---

## 💳 Stripe Ödeme Entegrasyonu

Stripe ile Plus paket aboneliği satışı gerçekleştirmek için:

1. Stripe Dashboard üzerinden bir **Recurring (Aylık/Yıllık)** Ürün ve Fiyat oluşturun.
2. Fiyat ID'sini (`price_...`) `.env.local` dosyasına `STRIPE_PLUS_PRICE_ID` olarak ekleyin.
3. Webhook endpoint'inizi ekleyin: `https://domaininiz.com/api/odeme/webhook`
   - Dinlenecek olaylar: `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_failed`
4. Üretilen Webhook Secret (`whsec_...`) bilgisini `STRIPE_WEBHOOK_SECRET` değişkenine atayın.

---

## ⚙️ Ortam Değişkenleri Tablosu

| Değişken Adı | Açıklama | Zorunlu mu? |
| --- | --- | --- |
| `GEMINI_API_KEY` | Google AI Studio API anahtarı | **Evet** |
| `GEMINI_MODEL` | Varsayılan model (Örn: `gemini-3.6-flash`) | Hayır |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Proje URL adresi | Üyelik için Evet |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Anon/Publishable API Anahtarı | Üyelik için Evet |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Yönetici (Service Role) Anahtarı | Webhook için Evet |
| `STRIPE_SECRET_KEY` | Stripe gizli API anahtarı (`sk_test_...` / `sk_live_...`) | Ödeme için Evet |
| `STRIPE_WEBHOOK_SECRET` | Stripe Webhook imza doğrulama anahtarı (`whsec_...`) | Ödeme için Evet |
| `STRIPE_PLUS_PRICE_ID` | Stripe Plus paketi Fiyat ID'si | Ödeme için Evet |
| `NEXT_PUBLIC_SITE_URL` | Uygulama canlı site adresi (Örn: `https://muselum.vercel.app`) | Evet |

---

## 📂 Proje Yapısı

```
muselum/
├── .env.example              # Örnek ortam değişkenleri kılavuzu
├── next.config.ts            # Next.js 16 yapılandırması & Turbopack ayarları
├── supabase/
│   └── schema.sql            # PostgreSQL RLS şeması & Otomatik trigger betiği
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── modeller/     # Kullanılabilir Gemini modellerini listeleyen endpoint
│   │   │   ├── odeme/        # Stripe ödeme başlatma ve webhook endpointleri
│   │   │   └── sohbet/       # Gemini API streaming (akışlı) sohbet endpointi
│   │   ├── odeme/            # Ödeme yönlendirme ve sonuç sayfaları
│   │   ├── error.tsx         # Küresel Hata Yakalama (Error Boundary)
│   │   ├── globals.css       # Tailwind CSS 4 & Tema renk değişkenleri
│   │   ├── layout.tsx        # Kök layout, SEO ve OpenGraph ayarları
│   │   ├── not-found.tsx     # Özel 404 sayfası
│   │   └── page.tsx          # Ana sohbet ekranı & istemci durumu
│   ├── components/           # UI Bileşenleri (YanPanel, Mesajlar, YazmaAlani vb.)
│   ├── lib/                  # Yardımcı modüller (prompt, dosya, ses, supabase vb.)
│   └── proxy.ts              # Supabase oturum yenileme middleware/proxy
└── README.md
```

---

## 🌐 Canlıya Alım (Deployment)

### Vercel Üzerinde Yayınlama
1. Projenizi GitHub / GitLab üzerine push edin.
2. [Vercel Console](https://vercel.com) üzerinden **Import Project** seçeneğini kullanın.
3. **Environment Variables** bölümüne yukarıdaki tablodan kendi anahtarlarınızı ekleyin.
4. **Deploy** butonuna basın. Next.js 16 App Router mimarisi otomatik algılanacak ve birkaç saniye içinde canlıya alınacaktır.

---

## ⚠️ Sorumluluk Reddi ve Mevzuat Uyarısı

11 Muselum tarafından sunulan yanıtlar genel hukuki bilgilendirme mahiyetindedir. Mevzuat değişken yapıda olup somut uyuşmazlıklarda hukuki tavsiye veya avukat görüşü yerine geçmez. Kritik durumlarda resmi gazete ve güncel mevzuat metinleri teyit edilmelidir.

---

## 📄 Lisans ve Telif

Copyright © 2026 11Hopem. Bu proje 11Hopem özel mülkiyetindedir. Tüm hakları saklıdır.
İletişim: [https://11hopem.com](https://11hopem.com) | destek@11hopem.com
