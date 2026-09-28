import { ApiError, GoogleGenAI } from "@google/genai";
import { SISTEM_YONERGESI } from "@/lib/prompt";
import {
  istemciIpAl,
  kureselRateLimitKontrol,
  rateLimitKontrol,
} from "@/lib/rate-limit";

export const runtime = "nodejs";
export const maxDuration = 60;

const VARSAYILAN_MODEL = process.env.GEMINI_MODEL || "gemini-3.6-flash";
const AZAMI_MESAJ = 10;

type GelenEk = {
  ad: string;
  mimeTuru: string;
  metin?: string;
  veri?: string;
};

type GelenMesaj = {
  rol: "user" | "assistant";
  icerik: string;
  ekler?: GelenEk[];
};
type Govde = { mesajlar: GelenMesaj[]; model?: string; ekYonerge?: string };

function gecerli(govde: unknown): govde is Govde {
  if (typeof govde !== "object" || govde === null) return false;
  const { mesajlar } = govde as { mesajlar?: unknown };
  if (!Array.isArray(mesajlar) || mesajlar.length === 0) return false;
  return mesajlar.every(
    (m) =>
      typeof m === "object" &&
      m !== null &&
      (m.rol === "user" || m.rol === "assistant") &&
      typeof m.icerik === "string" &&
      (m.icerik.trim().length > 0 ||
        (Array.isArray(m.ekler) && m.ekler.length > 0)),
  );
}

function hatayiAcikla(hata: unknown, model: string): string {
  if (hata instanceof ApiError) {
    const ayrinti = hata.message.toLowerCase();
    if (ayrinti.includes("api key") || ayrinti.includes("api_key")) {
      return "API anahtarı geçersiz. .env.local dosyasındaki GEMINI_API_KEY değerini kontrol edin.";
    }
    if (hata.status === 429) {
      return "Kota doldu ya da yoğunluk var. Birkaç saniye sonra tekrar deneyin.";
    }
    if (hata.status === 404) {
      return `"${model}" modeli bulunamadı. Ayarlar'dan başka bir model seçin.`;
    }
    if (hata.status === 403) {
      return "Bu anahtarın Gemini API'ye erişim izni yok.";
    }
    if (hata.status >= 500) {
      return "Google tarafında geçici bir sorun var. Birazdan tekrar deneyin.";
    }
    if (hata.status === 400) {
      return "İstek reddedildi. Sorunuzu kısaltıp tekrar deneyin.";
    }
  }
  return "Bir hata oluştu. Lütfen tekrar deneyin.";
}

export async function POST(istek: Request) {
  // 1. Koruması: Küresel Devre Kesici (Tüm sunucuda dakikada maksimum 120 istek)
  const kuresel = kureselRateLimitKontrol(120, 60 * 1000);
  if (!kuresel.basarili) {
    return Response.json(
      {
        error:
          "Sunucu genelinde anlık yoğunluk var. Korumalar nedeniyle lütfen birkaç saniye bekleyip tekrar deneyin.",
      },
      { status: 429 },
    );
  }

  // 2. Koruması: IP Bazlı İstek Sınırı (IP başına dakikada maksimum 30 istek)
  const ip = istemciIpAl(istek);
  const limit = rateLimitKontrol(ip, 30, 60 * 1000);
  if (!limit.basarili) {
    return Response.json(
      {
        error:
          "Çok fazla istek gönderdiniz. Lütfen 1 dakika bekleyip tekrar deneyin.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": Math.ceil(limit.sifirlanmaMs / 1000).toString(),
        },
      },
    );
  }

  const anahtar = process.env.GEMINI_API_KEY;
  if (!anahtar) {
    return Response.json(
      {
        error:
          "GEMINI_API_KEY tanımlı değil. .env.local dosyasını kontrol edin.",
      },
      { status: 500 },
    );
  }

  let govde: unknown;
  try {
    govde = await istek.json();
  } catch {
    return Response.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  if (!gecerli(govde)) {
    return Response.json({ error: "Geçersiz mesaj listesi." }, { status: 400 });
  }

  // Eski/geçersiz model kalıntılarını varsayılana düşür
  let model = govde.model?.trim() || VARSAYILAN_MODEL;
  if (model.includes("1.5") || model.includes("1.0")) {
    model = VARSAYILAN_MODEL;
  }

  const ek = govde.ekYonerge?.trim().slice(0, 1000);
  const yonerge = ek
    ? `${SISTEM_YONERGESI}\n\n## Kullanıcının ek tercihleri\n${ek}`
    : SISTEM_YONERGESI;

  const icerikler = govde.mesajlar.slice(-AZAMI_MESAJ).map((m) => {
    const parcalar: Record<string, unknown>[] = [];

    for (const ek of m.ekler ?? []) {
      if (ek.metin) {
        parcalar.push({
          text: `--- Ek belge: ${ek.ad} ---\n${ek.metin.slice(0, 5000)}\n--- Belge sonu ---`,
        });
      } else if (ek.veri) {
        parcalar.push({
          inlineData: { mimeType: ek.mimeTuru, data: ek.veri },
        });
      }
    }

    if (m.icerik.trim()) parcalar.push({ text: m.icerik.slice(0, 2000) });
    if (parcalar.length === 0) parcalar.push({ text: "(boş mesaj)" });

    return { role: m.rol === "assistant" ? "model" : "user", parts: parcalar };
  });

  const ai = new GoogleGenAI({ apiKey: anahtar });
  const kodlayici = new TextEncoder();

  const akis = new ReadableStream({
    async start(kontrolcu) {
      try {
        let yanit;
        try {
          yanit = await ai.models.generateContentStream({
            model,
            contents: icerikler,
            config: {
              systemInstruction: yonerge,
              maxOutputTokens: 1500,
            },
          });
        } catch (mHata) {
          // Model bulunamazsa veya eskidiyse otomatik varsayılan modele düş
          console.warn(`[API /sohbet] "${model}" hatası, varsayılana geçiliyor.`, mHata);
          yanit = await ai.models.generateContentStream({
            model: VARSAYILAN_MODEL,
            contents: icerikler,
            config: {
              systemInstruction: yonerge,
              maxOutputTokens: 1500,
            },
          });
        }

        for await (const parca of yanit) {
          if (parca.text) kontrolcu.enqueue(kodlayici.encode(parca.text));
        }
      } catch (hata) {
        console.error("[/api/sohbet]", hata);
        kontrolcu.enqueue(kodlayici.encode("\n\n" + hatayiAcikla(hata, model)));
      } finally {
        kontrolcu.close();
      }
    },
  });

  return new Response(akis, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  });
}
