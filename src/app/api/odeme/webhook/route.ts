import { createHmac, timingSafeEqual } from "node:crypto";
import { yoneticiIstemcisi } from "@/lib/supabase/sunucu";

export const runtime = "nodejs";

/** Stripe-Signature başlığını doğrular (t=... , v1=...). */
function imzaGecerli(govde: string, baslik: string | null, sir: string): boolean {
  if (!baslik) return false;

  const parcalar = Object.fromEntries(
    baslik.split(",").map((p) => {
      const [anahtar, ...kalan] = p.trim().split("=");
      return [anahtar, kalan.join("=")];
    }),
  );

  const zaman = parcalar.t;
  const imza = parcalar.v1;
  if (!zaman || !imza) return false;

  // 5 dakikadan eski istekleri reddet (tekrar saldırısı).
  if (Math.abs(Date.now() / 1000 - Number(zaman)) > 300) return false;

  const beklenen = createHmac("sha256", sir)
    .update(`${zaman}.${govde}`)
    .digest("hex");

  const a = Buffer.from(beklenen, "utf8");
  const b = Buffer.from(imza, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(istek: Request) {
  const sir = process.env.STRIPE_WEBHOOK_SECRET;
  if (!sir) {
    return Response.json({ hata: "Webhook yapılandırılmadı." }, { status: 503 });
  }

  const govde = await istek.text();
  if (!imzaGecerli(govde, istek.headers.get("stripe-signature"), sir)) {
    return Response.json({ hata: "İmza doğrulanamadı." }, { status: 400 });
  }

  let olay: {
    type?: string;
    data?: { object?: Record<string, unknown> };
  };
  try {
    olay = JSON.parse(govde);
  } catch {
    return Response.json({ hata: "Geçersiz gövde." }, { status: 400 });
  }

  const nesne = olay.data?.object ?? {};
  const ustveri = (nesne.metadata ?? {}) as Record<string, string>;
  const kullaniciId =
    ustveri.kullanici_id ?? (nesne.client_reference_id as string | undefined);

  if (!kullaniciId) {
    return Response.json({ alindi: true, not: "kullanici_id yok" });
  }

  const supabase = yoneticiIstemcisi();

  switch (olay.type) {
    case "checkout.session.completed":
    case "customer.subscription.created":
    case "customer.subscription.updated": {
      const iptalEdiliyor = nesne.cancel_at_period_end === true;
      const durum = (nesne.status as string | undefined) ?? "active";
      const etkin = ["active", "trialing", "complete"].includes(durum);

      await supabase.from("abonelikler").upsert(
        {
          kullanici_id: kullaniciId,
          plan: etkin ? "plus" : "ucretsiz",
          durum: iptalEdiliyor ? "iptal" : etkin ? "etkin" : "beklemede",
          saglayici: "stripe",
          saglayici_referansi:
            (nesne.subscription as string | undefined) ??
            (nesne.id as string | undefined) ??
            null,
          bitis: nesne.current_period_end
            ? new Date(Number(nesne.current_period_end) * 1000).toISOString()
            : null,
        },
        { onConflict: "kullanici_id" },
      );
      break;
    }

    case "customer.subscription.deleted":
    case "invoice.payment_failed": {
      await supabase.from("abonelikler").upsert(
        {
          kullanici_id: kullaniciId,
          plan: "ucretsiz",
          durum: olay.type === "invoice.payment_failed" ? "basarisiz" : "iptal",
          saglayici: "stripe",
        },
        { onConflict: "kullanici_id" },
      );
      break;
    }
  }

  return Response.json({ alindi: true });
}
