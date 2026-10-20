"use client";

import { useEffect, useRef, useState } from "react";
import type { Ek } from "@/lib/types";
import { KABUL_EDILEN_UZANTILAR, dosyayiEkeCevir } from "@/lib/dosya";
import { kayitBaslat, sureYazisi, type SesKaydi } from "@/lib/ses";
import { kimlikUret } from "@/lib/depo";
import { EkListesi } from "@/components/Ekler";
import {
  AtacIkonu,
  DurdurIkonu,
  GonderIkonu,
  KalkanIkonu,
  KapatIkonu,
  MikrofonIkonu,
} from "@/components/Ikonlar";

type Props = {
  deger: string;
  ekler: Ek[];
  onDegistir: (deger: string) => void;
  onEklerDegisti: (ekler: Ek[]) => void;
  onGonder: () => void;
  onDurdur: () => void;
  yaziliyor: boolean;
  enterIleGonder: boolean;
};

export function YazmaAlani({
  deger,
  ekler,
  onDegistir,
  onEklerDegisti,
  onGonder,
  onDurdur,
  yaziliyor,
  enterIleGonder,
}: Props) {
  const alanRef = useRef<HTMLTextAreaElement>(null);
  const dosyaRef = useRef<HTMLInputElement>(null);
  const kayitRef = useRef<SesKaydi | null>(null);
  const sayacRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [hata, setHata] = useState("");
  const [yukleniyor, setYukleniyor] = useState(false);
  const [kaydediyor, setKaydediyor] = useState(false);
  const [saniye, setSaniye] = useState(0);

  useEffect(() => {
    const alan = alanRef.current;
    if (!alan) return;
    if (deger === "") {
      alan.style.height = "";
      return;
    }
    alan.style.height = "0px";
    alan.style.height = Math.min(alan.scrollHeight, 200) + "px";
  }, [deger]);

  useEffect(() => {
    return () => {
      if (sayacRef.current) clearInterval(sayacRef.current);
      kayitRef.current?.iptal();
    };
  }, []);

  async function dosyaEkle(dosyalar: FileList | null) {
    if (!dosyalar?.length) return;
    setHata("");
    setYukleniyor(true);
    const yeniler: Ek[] = [];
    for (const dosya of Array.from(dosyalar)) {
      try {
        yeniler.push(await dosyayiEkeCevir(dosya));
      } catch (sorun) {
        setHata(sorun instanceof Error ? sorun.message : "Dosya okunamadı.");
      }
    }
    if (yeniler.length) onEklerDegisti([...ekler, ...yeniler]);
    setYukleniyor(false);
  }

  async function kaydiBaslat() {
    setHata("");
    try {
      kayitRef.current = await kayitBaslat();
      setKaydediyor(true);
      setSaniye(0);
      sayacRef.current = setInterval(() => setSaniye((s) => s + 1), 1000);
    } catch {
      setHata("Mikrofona erişilemedi. Tarayıcı izinlerini kontrol edin.");
    }
  }

  function sayaciDurdur() {
    if (sayacRef.current) clearInterval(sayacRef.current);
    sayacRef.current = null;
    setKaydediyor(false);
  }

  async function kaydiBitir() {
    const kayit = kayitRef.current;
    if (!kayit) return;
    sayaciDurdur();
    try {
      const sonuc = await kayit.durdur();
      onEklerDegisti([
        ...ekler,
        {
          id: kimlikUret(),
          ad: `Ses kaydı (${sureYazisi(sonuc.saniye)})`,
          tur: "ses",
          mimeTuru: "audio/wav",
          boyut: sonuc.boyut,
          veri: sonuc.base64,
        },
      ]);
    } catch {
      setHata("Ses kaydı işlenemedi.");
    } finally {
      kayitRef.current = null;
    }
  }

  function kaydiIptal() {
    sayaciDurdur();
    kayitRef.current?.iptal();
    kayitRef.current = null;
  }

  const gonderilebilir = !yaziliyor && (deger.trim() !== "" || ekler.length > 0);

  return (
    <div className="mx-auto w-full max-w-3xl shrink-0 px-4 pb-4">
      {hata && (
        <p className="mb-2 rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-500">
          {hata}
        </p>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (gonderilebilir) onGonder();
        }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          dosyaEkle(e.dataTransfer.files);
        }}
        className="rounded-3xl border border-border bg-bg p-2 shadow-sm focus-within:border-fg/25"
      >
        {ekler.length > 0 && (
          <div className="px-1 pt-1 pb-2">
            <EkListesi
              ekler={ekler}
              onSil={(id) => onEklerDegisti(ekler.filter((e) => e.id !== id))}
            />
          </div>
        )}

        {kaydediyor ? (
          <div className="flex items-center gap-3 px-3 py-2">
            <span className="size-2.5 animate-pulse rounded-full bg-red-500" />
            <span className="text-sm tabular-nums">{sureYazisi(saniye)}</span>
            <span className="text-sm text-muted">Kaydediliyor…</span>
            <button
              type="button"
              onClick={kaydiIptal}
              aria-label="Kaydı iptal et"
              className="ml-auto grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-hover hover:text-fg"
            >
              <KapatIkonu className="size-5" />
            </button>
            <button
              type="button"
              onClick={kaydiBitir}
              aria-label="Kaydı bitir ve ekle"
              className="grid size-9 place-items-center rounded-full bg-accent text-accent-fg"
            >
              <DurdurIkonu className="size-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-end gap-1">
            <button
              type="button"
              onClick={() => dosyaRef.current?.click()}
              disabled={yukleniyor}
              aria-label="Belge ekle"
              title="Belge ekle (UDF, PDF, DOCX…)"
              className="grid size-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-hover hover:text-fg disabled:opacity-40"
            >
              <AtacIkonu className="size-5" />
            </button>

            <textarea
              ref={alanRef}
              value={deger}
              onChange={(e) => onDegistir(e.target.value)}
              onKeyDown={(e) => {
                const birlesik = e.metaKey || e.ctrlKey;
                if (e.key !== "Enter") return;
                if (enterIleGonder ? !e.shiftKey && !birlesik : birlesik) {
                  e.preventDefault();
                  if (gonderilebilir) onGonder();
                }
              }}
              onPaste={(e) => {
                if (e.clipboardData.files.length) {
                  e.preventDefault();
                  dosyaEkle(e.clipboardData.files);
                }
              }}
              rows={1}
              placeholder={yukleniyor ? "Belge okunuyor…" : "11 Muselum'a sorun"}
              aria-label="Mesajınız"
              className="max-h-50 flex-1 resize-none overflow-y-auto bg-transparent px-2 py-2 text-[15px] outline-none placeholder:text-muted"
            />

            <button
              type="button"
              onClick={kaydiBaslat}
              aria-label="Sesli soru sor"
              title="Sesli soru sor"
              className="grid size-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-hover hover:text-fg"
            >
              <MikrofonIkonu className="size-5" />
            </button>

            {yaziliyor ? (
              <button
                type="button"
                onClick={onDurdur}
                aria-label="Üretimi durdur"
                title="Durdur"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-accent-fg"
              >
                <DurdurIkonu className="size-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!gonderilebilir}
                aria-label="Gönder"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-accent-fg transition-opacity disabled:opacity-25"
              >
                <GonderIkonu className="size-4.5" />
              </button>
            )}
          </div>
        )}

        <input
          ref={dosyaRef}
          type="file"
          multiple
          accept={KABUL_EDILEN_UZANTILAR}
          onChange={(e) => {
            dosyaEkle(e.target.files);
            e.target.value = "";
          }}
          className="hidden"
        />
      </form>

      <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
        <KalkanIkonu className="size-3.5 shrink-0" />
        Belgeleriniz cihazınızda kalır, sunucumuzda saklanmaz. Genel
        bilgilendirmedir, avukat görüşü yerine geçmez.
      </p>
    </div>
  );
}
