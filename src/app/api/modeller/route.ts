import { GoogleGenAI } from "@google/genai";

export const runtime = "nodejs";
export const revalidate = 3600;

const ELENECEK = [
  "embedding",
  "aqa",
  "tuning",
  "robotics",
  "computer-use",
  "tts",
  "live",
  "native-audio",
  "image",
];

export async function GET() {
  const anahtar = process.env.GEMINI_API_KEY;
  if (!anahtar) {
    return Response.json(
      { error: "GEMINI_API_KEY tanımlı değil." },
      { status: 500 },
    );
  }

  try {
    const ai = new GoogleGenAI({ apiKey: anahtar });
    const sayfalar = await ai.models.list();
    const isimler = new Set<string>();

    for await (const model of sayfalar) {
      const ad = (model.name ?? "").replace(/^models\//, "");
      if (!ad.startsWith("gemini")) continue;
      if (ELENECEK.some((parca) => ad.includes(parca))) continue;
      if (!model.supportedActions?.includes("generateContent")) continue;
      isimler.add(ad);
    }

    return Response.json({ modeller: [...isimler].sort() });
  } catch (hata) {
    console.error("[/api/modeller]", hata);
    return Response.json(
      { error: "Model listesi alınamadı." },
      { status: 502 },
    );
  }
}
