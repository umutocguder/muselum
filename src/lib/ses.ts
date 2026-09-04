import { bayttanBase64 } from "@/lib/dosya";

const ORNEKLEME = 16000;

function enIyiMimeTuru(): string {
  const adaylar = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
    "audio/ogg;codecs=opus",
  ];
  for (const tur of adaylar) {
    if (MediaRecorder.isTypeSupported(tur)) return tur;
  }
  return "";
}

/**
 * Tarayıcıların ürettiği kayıt biçimi (webm/mp4) modelin desteklediği
 * listede olmayabildiği için kaydı 16 kHz mono WAV'a çeviriyoruz.
 */
async function wavaCevir(blob: Blob): Promise<Uint8Array> {
  const ham = await blob.arrayBuffer();
  const AudioCtx =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;

  const cozucu = new AudioCtx();
  const tampon = await cozucu.decodeAudioData(ham);
  await cozucu.close();

  const uzunluk = Math.ceil(tampon.duration * ORNEKLEME);
  const cevrimCtx = new OfflineAudioContext(1, uzunluk, ORNEKLEME);
  const kaynak = cevrimCtx.createBufferSource();
  kaynak.buffer = tampon;
  kaynak.connect(cevrimCtx.destination);
  kaynak.start();
  const sonuc = await cevrimCtx.startRendering();
  const ornekler = sonuc.getChannelData(0);

  const cikti = new ArrayBuffer(44 + ornekler.length * 2);
  const gorunum = new DataView(cikti);
  const yaz = (konum: number, metin: string) => {
    for (let i = 0; i < metin.length; i++) {
      gorunum.setUint8(konum + i, metin.charCodeAt(i));
    }
  };

  yaz(0, "RIFF");
  gorunum.setUint32(4, 36 + ornekler.length * 2, true);
  yaz(8, "WAVEfmt ");
  gorunum.setUint32(16, 16, true);
  gorunum.setUint16(20, 1, true);
  gorunum.setUint16(22, 1, true);
  gorunum.setUint32(24, ORNEKLEME, true);
  gorunum.setUint32(28, ORNEKLEME * 2, true);
  gorunum.setUint16(32, 2, true);
  gorunum.setUint16(34, 16, true);
  yaz(36, "data");
  gorunum.setUint32(40, ornekler.length * 2, true);

  let konum = 44;
  for (let i = 0; i < ornekler.length; i++) {
    const s = Math.max(-1, Math.min(1, ornekler[i]));
    gorunum.setInt16(konum, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    konum += 2;
  }

  return new Uint8Array(cikti);
}

export type SesKaydi = {
  durdur: () => Promise<{ base64: string; boyut: number; saniye: number }>;
  iptal: () => void;
};

export async function kayitBaslat(): Promise<SesKaydi> {
  const akis = await navigator.mediaDevices.getUserMedia({ audio: true });
  const tur = enIyiMimeTuru();
  const kaydedici = new MediaRecorder(akis, tur ? { mimeType: tur } : undefined);
  const parcalar: Blob[] = [];
  const baslangic = Date.now();

  kaydedici.ondataavailable = (olay) => {
    if (olay.data.size > 0) parcalar.push(olay.data);
  };
  kaydedici.start();

  const akisiKapat = () => akis.getTracks().forEach((iz) => iz.stop());

  return {
    durdur: () =>
      new Promise((coz, reddet) => {
        kaydedici.onstop = async () => {
          akisiKapat();
          try {
            const blob = new Blob(parcalar, {
              type: kaydedici.mimeType || "audio/webm",
            });
            const wav = await wavaCevir(blob);
            coz({
              base64: bayttanBase64(wav),
              boyut: wav.length,
              saniye: Math.round((Date.now() - baslangic) / 1000),
            });
          } catch (hata) {
            reddet(hata);
          }
        };
        kaydedici.stop();
      }),
    iptal: () => {
      if (kaydedici.state !== "inactive") kaydedici.stop();
      akisiKapat();
    },
  };
}

export function sureYazisi(saniye: number): string {
  const dk = Math.floor(saniye / 60);
  const sn = saniye % 60;
  return `${dk}:${String(sn).padStart(2, "0")}`;
}
