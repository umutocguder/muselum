"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Ayarlar, Ek, Mesaj, Sohbet } from "@/lib/types";
import { VARSAYILAN_AYARLAR } from "@/lib/types";
import {
  ayarlariKaydet,
  ayarlariYukle,
  basliktanUret,
  kimlikUret,
  sohbetleriKaydet,
  sohbetleriYukle,
  temaUygula,
} from "@/lib/depo";
import { YanPanel } from "@/components/YanPanel";
import { AyarPenceresi } from "@/components/Ayarlar";
import { GirisPenceresi } from "@/components/Hesap";
import { useOturum } from "@/lib/oturum";
import { PlanPenceresi } from "@/components/Planlar";
import { MesajListesi } from "@/components/Mesajlar";
import { YazmaAlani } from "@/components/YazmaAlani";
import { PanelIkonu, YeniSohbetIkonu } from "@/components/Ikonlar";

const ORNEKLER = [
  "Kira sözleşmemi süresinden önce feshedersem ne olur?",
  "İşten haksız çıkarıldım, hangi haklarım var?",
  "Tüketici hakem heyetine başvuru sınırı nedir?",
  "Miras payım nasıl hesaplanır?",
];

export default function AnaSayfa() {
  const [hazir, setHazir] = useState(false);
  const [sohbetler, setSohbetler] = useState<Sohbet[]>([]);
  const [aktifId, setAktifId] = useState<string | null>(null);
  const [ayarlar, setAyarlar] = useState<Ayarlar>(VARSAYILAN_AYARLAR);
  const [girdi, setGirdi] = useState("");
  const [ekler, setEkler] = useState<Ek[]>([]);
  const { kullanici, yenile: oturumuYenile, cikisYap } = useOturum();
  const [girisAcik, setGirisAcik] = useState(false);
  const [planAcik, setPlanAcik] = useState(false);
  const [yaziliyor, setYaziliyor] = useState(false);
  const [panelAcik, setPanelAcik] = useState(false);
  const [ayarAcik, setAyarAcik] = useState(false);

  const sonRef = useRef<HTMLDivElement>(null);
  const iptalRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const kayitli = sohbetleriYukle();
    const kayitliAyar = ayarlariYukle();
    setSohbetler(kayitli);
    setAktifId(kayitli[0]?.id ?? null);
    setAyarlar(kayitliAyar);
    temaUygula(kayitliAyar.tema);
    setHazir(true);
  }, []);

  useEffect(() => {
    if (hazir) sohbetleriKaydet(sohbetler);
  }, [sohbetler, hazir]);

  useEffect(() => {
    if (!hazir) return;
    ayarlariKaydet(ayarlar);
    temaUygula(ayarlar.tema);
  }, [ayarlar, hazir]);

  const aktif = sohbetler.find((s) => s.id === aktifId) ?? null;
  const mesajlar = aktif?.mesajlar ?? [];

  useEffect(() => {
    sonRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [mesajlar, yaziliyor]);

  const sohbetiGuncelle = useCallback(
    (id: string, uygula: (s: Sohbet) => Sohbet) => {
      setSohbetler((onceki) =>
        onceki.map((s) => (s.id === id ? uygula(s) : s)),
      );
    },
    [],
  );

  function yeniSohbet() {
    iptalRef.current?.abort();
    setAktifId(null);
    setGirdi("");
    setEkler([]);
    setPanelAcik(false);
  }

  function sohbetSil(id: string) {
    setSohbetler((onceki) => {
      const kalan = onceki.filter((s) => s.id !== id);
      if (id === aktifId) setAktifId(kalan[0]?.id ?? null);
      return kalan;
    });
  }

  async function gonder(metin: string) {
    const soru = metin.trim();
    const gonderilecekEkler = ekler;
    if ((!soru && gonderilecekEkler.length === 0) || yaziliyor) return;

    const kullanici: Mesaj = {
      id: kimlikUret(),
      rol: "user",
      icerik: soru,
      ekler: gonderilecekEkler.length ? gonderilecekEkler : undefined,
    };
    const cevap: Mesaj = { id: kimlikUret(), rol: "assistant", icerik: "" };

    let hedefId = aktifId;
    let gecmis: Mesaj[];

    if (aktif) {
      gecmis = [...aktif.mesajlar, kullanici];
      sohbetiGuncelle(aktif.id, (s) => ({
        ...s,
        mesajlar: [...s.mesajlar, kullanici, cevap],
        guncellenme: Date.now(),
      }));
    } else {
      const yeni: Sohbet = {
        id: kimlikUret(),
        baslik: basliktanUret(soru || gonderilecekEkler[0]?.ad || "Yeni sohbet"),
        mesajlar: [kullanici, cevap],
        guncellenme: Date.now(),
      };
      hedefId = yeni.id;
      gecmis = [kullanici];
      setSohbetler((onceki) => [yeni, ...onceki]);
      setAktifId(yeni.id);
    }

    setGirdi("");
    setEkler([]);
    setYaziliyor(true);

    const kontrol = new AbortController();
    iptalRef.current = kontrol;

    try {
      const istek = await fetch("/api/sohbet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: kontrol.signal,
        body: JSON.stringify({
          mesajlar: gecmis.map((m) => ({
            rol: m.rol,
            icerik: m.icerik,
            ekler: m.ekler,
          })),
          model: ayarlar.model || undefined,
          ekYonerge: ayarlar.ekYonerge || undefined,
        }),
      });

      if (!istek.ok || !istek.body) {
        const { error } = await istek.json().catch(() => ({ error: null }));
        throw new Error(error ?? "İstek başarısız oldu.");
      }

      const okuyucu = istek.body.getReader();
      const cozucu = new TextDecoder();
      let birikim = "";

      for (;;) {
        const { done, value } = await okuyucu.read();
        if (done) break;
        birikim += cozucu.decode(value, { stream: true });
        const anlik = birikim;
        sohbetiGuncelle(hedefId!, (s) => ({
          ...s,
          mesajlar: s.mesajlar.map((m) =>
            m.id === cevap.id ? { ...m, icerik: anlik } : m,
          ),
          guncellenme: Date.now(),
        }));
      }
    } catch (hata) {
      const durduruldu = hata instanceof DOMException && hata.name === "AbortError";
      const mesaj = durduruldu
        ? ""
        : hata instanceof Error
          ? hata.message
          : "Beklenmeyen bir hata oluştu.";
      if (mesaj) {
        sohbetiGuncelle(hedefId!, (s) => ({
          ...s,
          mesajlar: s.mesajlar.map((m) =>
            m.id === cevap.id ? { ...m, icerik: mesaj } : m,
          ),
        }));
      }
    } finally {
      setYaziliyor(false);
      iptalRef.current = null;
    }
  }

  if (!hazir) return null;

  const bos = mesajlar.length === 0;

  return (
    <div className="flex h-dvh">
      <YanPanel
        sohbetler={sohbetler}
        aktifId={aktifId}
        acik={panelAcik}
        onKapat={() => setPanelAcik(false)}
        onYeniSohbet={yeniSohbet}
        onSec={(id) => {
          setAktifId(id);
          setPanelAcik(false);
        }}
        onSil={sohbetSil}
        onYenidenAdlandir={(id, baslik) =>
          sohbetiGuncelle(id, (s) => ({ ...s, baslik }))
        }
        onAyarlar={() => setAyarAcik(true)}
        kullanici={kullanici}
        onGiris={() => setGirisAcik(true)}
        onCikis={cikisYap}
        onPlanlar={() => setPlanAcik(true)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-1 border-b border-border px-3 py-2.5 md:border-transparent">
          <button
            onClick={() => setPanelAcik(true)}
            aria-label="Sohbet geçmişini aç"
            className="grid size-9 place-items-center rounded-lg text-muted transition-colors hover:bg-hover hover:text-fg md:hidden"
          >
            <PanelIkonu className="size-5" />
          </button>
          <span className="truncate px-1 text-sm font-medium">
            {aktif?.baslik ?? "11 Muselum"}
          </span>
          <button
            onClick={yeniSohbet}
            aria-label="Yeni sohbet"
            className="ml-auto grid size-9 place-items-center rounded-lg text-muted transition-colors hover:bg-hover hover:text-fg md:hidden"
          >
            <YeniSohbetIkonu className="size-5" />
          </button>
        </header>

        <main className="flex-1 overflow-y-auto">
          {bos ? (
            <div className="mx-auto flex h-full max-w-3xl flex-col justify-center px-4 pb-10">
              <h1 className="text-center text-2xl font-semibold tracking-tight sm:text-3xl">
                {kullanici?.ad
                  ? `Merhaba ${kullanici.ad.split(" ")[0]}, nasıl yardımcı olayım?`
                  : "Bugün hangi konuda yardımcı olayım?"}
              </h1>
              <p className="mt-2 text-center text-[15px] text-muted">
                Türk mevzuatına dayalı, sade Türkçe cevaplar.
              </p>
              <div className="mt-8 grid gap-2 sm:grid-cols-2">
                {ORNEKLER.map((ornek) => (
                  <button
                    key={ornek}
                    onClick={() => gonder(ornek)}
                    className="rounded-xl border border-border px-4 py-3 text-left text-sm text-muted transition-colors hover:bg-hover hover:text-fg"
                  >
                    {ornek}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl px-4 py-6">
              <MesajListesi mesajlar={mesajlar} yaziliyor={yaziliyor} />
              <div ref={sonRef} />
            </div>
          )}
        </main>

        <YazmaAlani
          deger={girdi}
          ekler={ekler}
          onEklerDegisti={setEkler}
          onDegistir={setGirdi}
          onGonder={() => gonder(girdi)}
          onDurdur={() => iptalRef.current?.abort()}
          yaziliyor={yaziliyor}
          enterIleGonder={ayarlar.enterIleGonder}
        />
      </div>

      {girisAcik && (
        <GirisPenceresi
          onKapat={() => setGirisAcik(false)}
          onBasarili={() => {
            setGirisAcik(false);
            oturumuYenile();
          }}
        />
      )}

      {planAcik && (
        <PlanPenceresi
          kullanici={kullanici}
          onKapat={() => setPlanAcik(false)}
        />
      )}

      {ayarAcik && (
        <AyarPenceresi
          ayarlar={ayarlar}
          onDegistir={setAyarlar}
          onKapat={() => setAyarAcik(false)}
          onTumunuSil={() => {
            setSohbetler([]);
            setAktifId(null);
          }}
        />
      )}
    </div>
  );
}
