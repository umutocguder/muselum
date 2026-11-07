import { type Ayarlar, type Sohbet, VARSAYILAN_AYARLAR } from "@/lib/types";

const SOHBET_ANAHTARI = "11muselum.sohbetler";
const ESKI_SOHBET_ANAHTARI = "muselum.sohbetler";
const AYAR_ANAHTARI = "11muselum.ayarlar";
const ESKI_AYAR_ANAHTARI = "muselum.ayarlar";

export function kimlikUret(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function sohbetleriYukle(): Sohbet[] {
  if (typeof window === "undefined") return [];
  try {
    const ham =
      window.localStorage.getItem(SOHBET_ANAHTARI) ||
      window.localStorage.getItem(ESKI_SOHBET_ANAHTARI);
    if (!ham) return [];
    const veri: unknown = JSON.parse(ham);
    if (!Array.isArray(veri)) return [];
    return veri.filter(
      (s): s is Sohbet =>
        typeof s === "object" &&
        s !== null &&
        typeof (s as Sohbet).id === "string" &&
        Array.isArray((s as Sohbet).mesajlar),
    );
  } catch {
    return [];
  }
}

export function sohbetleriKaydet(sohbetler: Sohbet[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SOHBET_ANAHTARI, JSON.stringify(sohbetler));
  } catch {
    // Depolama kotası dolduysa sessizce geç; sohbet bellekte çalışmaya devam eder.
  }
}

export function ayarlariYukle(): Ayarlar {
  if (typeof window === "undefined") return VARSAYILAN_AYARLAR;
  try {
    const ham =
      window.localStorage.getItem(AYAR_ANAHTARI) ||
      window.localStorage.getItem(ESKI_AYAR_ANAHTARI);
    if (!ham) return VARSAYILAN_AYARLAR;
    return { ...VARSAYILAN_AYARLAR, ...JSON.parse(ham) };
  } catch {
    return VARSAYILAN_AYARLAR;
  }
}

export function ayarlariKaydet(ayarlar: Ayarlar): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(AYAR_ANAHTARI, JSON.stringify(ayarlar));
  } catch {
    // yoksay
  }
}

export function basliktanUret(metin: string): string {
  const temiz = metin.replace(/\s+/g, " ").trim();
  return temiz.length > 40 ? temiz.slice(0, 40).trimEnd() + "…" : temiz;
}

export function temaUygula(tema: Ayarlar["tema"]): void {
  if (typeof document === "undefined") return;
  const kok = document.documentElement;
  if (tema === "sistem") {
    kok.removeAttribute("data-tema");
  } else {
    kok.setAttribute("data-tema", tema === "koyu" ? "koyu" : "acik");
  }
}

export function basHarfler(ad: string): string {
  const parcalar = ad.trim().split(/\s+/).filter(Boolean);
  if (parcalar.length === 0) return "?";
  if (parcalar.length === 1) return parcalar[0].slice(0, 1).toLocaleUpperCase("tr");
  return (parcalar[0][0] + parcalar[parcalar.length - 1][0]).toLocaleUpperCase("tr");
}
