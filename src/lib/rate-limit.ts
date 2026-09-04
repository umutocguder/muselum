/**
 * Bellek içi (In-Memory) Kayan Pencere (Sliding Window) Rate Limiter.
 * İstemci IP adresi bazlı kötüye kullanım ve API kota aşımını engeller.
 */

type IstekKaydi = {
  zamanlar: number[];
};

const depo = new Map<string, IstekKaydi>();

// Temizlik periyodu: 5 dakikada bir eski IP kayıtlarını bellekten temizler
setInterval(() => {
  const simdi = Date.now();
  const sinirZamani = simdi - 60 * 1000;
  for (const [ip, kayit] of depo.entries()) {
    kayit.zamanlar = kayit.zamanlar.filter((z) => z > sinirZamani);
    if (kayit.zamanlar.length === 0) {
      depo.delete(ip);
    }
  }
}, 5 * 60 * 1000);

export function istemciIpAl(istek: Request): string {
  const headers = istek.headers;
  const xForwardedFor = headers.get("x-forwarded-for");
  if (xForwardedFor) {
    return xForwardedFor.split(",")[0].trim();
  }
  const xRealIp = headers.get("x-real-ip");
  if (xRealIp) return xRealIp.trim();

  const cfIp = headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();

  return "127.0.0.1";
}

/**
 * Belirtilen IP için istek sınırını kontrol eder.
 * @param ip İstemci IP adresi
 * @param azamiIstek Pencere içindeki azami istek sayısı (Varsayılan: 20)
 * @param pencereMs Pencere süresi milisaniye cinsinden (Varsayılan: 60000 ms / 1 dk)
 */
export function rateLimitKontrol(
  ip: string,
  azamiIstek = 20,
  pencereMs = 60 * 1000,
): { basarili: boolean; kalan: number; sifirlanmaMs: number } {
  const simdi = Date.now();
  const pencereBaslangici = simdi - pencereMs;

  let kayit = depo.get(ip);
  if (!kayit) {
    kayit = { zamanlar: [] };
    depo.set(ip, kayit);
  }

  // Pencere dışındaki eski istekleri filtrelere
  kayit.zamanlar = kayit.zamanlar.filter((z) => z > pencereBaslangici);

  if (kayit.zamanlar.length >= azamiIstek) {
    const enEskiZaman = kayit.zamanlar[0];
    const sifirlanmaMs = Math.max(0, enEskiZaman + pencereMs - simdi);
    return {
      basarili: false,
      kalan: 0,
      sifirlanmaMs,
    };
  }

  kayit.zamanlar.push(simdi);
  return {
    basarili: true,
    kalan: azamiIstek - kayit.zamanlar.length,
    sifirlanmaMs: pencereMs,
  };
}

/**
 * Küresel Devre Kesici (Global Circuit Breaker):
 * Tüm sunucu genelinde (tüm IP'ler toplamı) dakika başına düşen maksimum istek sayısını sınırlar.
 * Botnet ve dağıtık DDoS saldırılarında Gemini API maliyetinin patlamasını %100 engeller.
 */
let kureselZamanlar: number[] = [];

export function kureselRateLimitKontrol(
  azamiKureselIstek = 30,
  pencereMs = 60 * 1000,
): { basarili: boolean; kalan: number } {
  const simdi = Date.now();
  const pencereBaslangici = simdi - pencereMs;

  kureselZamanlar = kureselZamanlar.filter((z) => z > pencereBaslangici);

  if (kureselZamanlar.length >= azamiKureselIstek) {
    return { basarili: false, kalan: 0 };
  }

  kureselZamanlar.push(simdi);
  return { basarili: true, kalan: azamiKureselIstek - kureselZamanlar.length };
}

