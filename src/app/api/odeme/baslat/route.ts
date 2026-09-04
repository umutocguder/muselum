import { sunucuIstemcisi } from "@/lib/supabase/sunucu";

export const runtime = "nodejs";

const PLUS_KURUS = 19900;

export async function POST() {
  const supabase = await sunucuIstemcisi();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return Response.json(
      { hata: "Ödeme başlatmak için giriş yapmalısınız." },
      { status: 401 },
    );
  }

  const gizliAnahtar = process.env.STRIPE_SECRET_KEY;
  const fiyatId = process.env.STRIPE_PLUS_PRICE_ID;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  if (!gizliAnahtar || !fiyatId) {
    return Response.json(
      {
        hata: "Ödeme sağlayıcısı henüz yapılandırılmadı.",
        ayrinti:
          "STRIPE_SECRET_KEY ve STRIPE_PLUS_PRICE_ID değerlerini .env.local dosyasına ekleyin.",
      },
      { status: 503 },
    );
  }

  const govde = new URLSearchParams({
    mode: "subscription",
    "line_items[0][price]": fiyatId,
    "line_items[0][quantity]": "1",
    success_url: `${siteUrl}/odeme/sonuc?durum=basarili`,
    cancel_url: `${siteUrl}/odeme?durum=iptal`,
    client_reference_id: user.id,
    customer_email: user.email ?? "",
    "metadata[kullanici_id]": user.id,
    "subscription_data[metadata][kullanici_id]": user.id,
  });

  const yanit = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${gizliAnahtar}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: govde,
  });

  const veri = (await yanit.json()) as { id?: string; url?: string; error?: { message?: string } };

  if (!yanit.ok || !veri.url) {
    console.error("[/api/odeme/baslat]", veri.error);
    return Response.json(
      { hata: "Ödeme oturumu oluşturulamadı. Lütfen tekrar deneyin." },
      { status: 502 },
    );
  }

  await supabase.from("odeme_girisimleri").insert({
    kullanici_id: user.id,
    plan: "plus",
    tutar_kurus: PLUS_KURUS,
    para_birimi: "TRY",
    saglayici: "stripe",
    saglayici_oturumu: veri.id ?? null,
    durum: "baslatildi",
  });

  return Response.json({ url: veri.url });
}
