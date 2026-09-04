import { unzipSync, strFromU8 } from "fflate";
import { AZAMI_DOSYA_BOYUTU, type Ek, type EkTuru } from "@/lib/types";
import { kimlikUret } from "@/lib/depo";

/** Gemini'nin doğrudan işleyebildiği, metne çevirmeden ilettiğimiz türler. */
const DOGRUDAN_MIME = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/heic",
  "image/heif",
];

export const KABUL_EDILEN_UZANTILAR =
  ".udf,.pdf,.docx,.txt,.md,.csv,.rtf,.png,.jpg,.jpeg,.webp";

function uzanti(ad: string): string {
  const i = ad.lastIndexOf(".");
  return i === -1 ? "" : ad.slice(i + 1).toLowerCase();
}

function duzenle(metin: string): string {
  return metin
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * UDF metnini CDATA bloğunda taşır; etiket temizleme regex'i bu bloğu bütün
 * olarak yutacağı için önce CDATA içerikleri ayrıştırılır.
 */
function xmlKokMetni(xml: string): string {
  const cdata = [...xml.matchAll(/<!\[CDATA\[([\s\S]*?)\]\]>/g)].map((e) => e[1]);
  if (cdata.length) return duzenle(cdata.join("\n"));

  return duzenle(
    xml
      .replace(/<\?xml[^>]*\?>/g, "")
      .replace(/<[^>]+>/g, "\n")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&apos;/g, "'")
      .replace(/&amp;/g, "&"),
  );
}

/**
 * UDF (UYAP Doküman Formatı) bir zip arşividir; metin `content.xml` içinde
 * durur. Arşivde content.xml yoksa ilk xml dosyası denenir.
 */
function udfMetni(bayt: Uint8Array): string {
  const arsiv = unzipSync(bayt);
  const adlar = Object.keys(arsiv);
  const hedef =
    adlar.find((a) => a.toLowerCase().endsWith("content.xml")) ??
    adlar.find((a) => a.toLowerCase().endsWith(".xml"));
  if (!hedef) throw new Error("UDF içinde content.xml bulunamadı.");
  return xmlKokMetni(strFromU8(arsiv[hedef]));
}

function docxMetni(bayt: Uint8Array): string {
  const arsiv = unzipSync(bayt);
  const govde = arsiv["word/document.xml"];
  if (!govde) throw new Error("DOCX içeriği okunamadı.");
  const xml = strFromU8(govde)
    .replace(/<\/w:p>/g, "\n")
    .replace(/<w:tab[^>]*\/>/g, "\t");
  return xmlKokMetni(xml);
}

export function bayttanBase64(bayt: Uint8Array): string {
  let ikili = "";
  const dilim = 0x8000;
  for (let i = 0; i < bayt.length; i += dilim) {
    ikili += String.fromCharCode(...bayt.subarray(i, i + dilim));
  }
  return btoa(ikili);
}

export function boyutYazisi(bayt: number): string {
  if (bayt < 1024) return `${bayt} B`;
  if (bayt < 1024 * 1024) return `${Math.round(bayt / 1024)} KB`;
  return `${(bayt / (1024 * 1024)).toFixed(1)} MB`;
}

export async function dosyayiEkeCevir(dosya: File): Promise<Ek> {
  if (dosya.size > AZAMI_DOSYA_BOYUTU) {
    throw new Error(
      `"${dosya.name}" çok büyük (en fazla ${boyutYazisi(AZAMI_DOSYA_BOYUTU)}).`,
    );
  }

  const uz = uzanti(dosya.name);
  const bayt = new Uint8Array(await dosya.arrayBuffer());
  const temel = {
    id: kimlikUret(),
    ad: dosya.name,
    boyut: dosya.size,
  };

  if (uz === "udf") {
    return {
      ...temel,
      tur: "belge" as EkTuru,
      mimeTuru: "application/x-udf",
      metin: udfMetni(bayt),
    };
  }

  if (uz === "docx") {
    return {
      ...temel,
      tur: "belge" as EkTuru,
      mimeTuru:
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      metin: docxMetni(bayt),
    };
  }

  if (["txt", "md", "csv", "rtf"].includes(uz)) {
    return {
      ...temel,
      tur: "belge" as EkTuru,
      mimeTuru: "text/plain",
      metin: strFromU8(bayt),
    };
  }

  const mime = dosya.type || (uz === "pdf" ? "application/pdf" : "");
  if (DOGRUDAN_MIME.includes(mime)) {
    return {
      ...temel,
      tur: mime.startsWith("image/") ? ("gorsel" as EkTuru) : ("belge" as EkTuru),
      mimeTuru: mime,
      veri: bayttanBase64(bayt),
    };
  }

  throw new Error(
    `"${dosya.name}" desteklenmiyor. UDF, PDF, DOCX, TXT ve görsel dosyaları ekleyebilirsiniz.`,
  );
}
