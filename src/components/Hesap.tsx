"use client";

import { useEffect, useRef, useState } from "react";
import type { Kullanici } from "@/lib/types";
import { basHarfler } from "@/lib/depo";
import { tarayiciIstemcisi } from "@/lib/supabase/tarayici";
import {
  AyarIkonu,
  CikisIkonu,
  KapatIkonu,
  YildizIkonu,
} from "@/components/Ikonlar";

export function HesapAlani({
  kullanici,
  onGiris,
  onCikis,
  onAyarlar,
  onPlanlar,
}: {
  kullanici: Kullanici | null;
  onGiris: () => void;
  onCikis: () => void;
  onAyarlar: () => void;
  onPlanlar: () => void;
}) {
  const [acik, setAcik] = useState(false);
  const kutuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!acik) return;
    const disariTikla = (olay: MouseEvent) => {
      if (!kutuRef.current?.contains(olay.target as Node)) setAcik(false);
    };
    document.addEventListener("mousedown", disariTikla);
    return () => document.removeEventListener("mousedown", disariTikla);
  }, [acik]);

  if (!kullanici) {
    return (
      <button
        onClick={onGiris}
        aria-label="Giriş yap"
        className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors hover:bg-hover"
      >
        <span className="grid size-7 shrink-0 place-items-center rounded-full border border-border text-xs text-muted">
          ?
        </span>
        <span className="text-left">
          <span className="block font-medium">Giriş yap</span>
          <span className="block text-xs text-muted">
            Sohbetlerinizi adlandırın
          </span>
        </span>
      </button>
    );
  }

  return (
    <div ref={kutuRef} className="relative">
      {acik && (
        <div className="absolute bottom-full left-0 mb-2 w-full overflow-hidden rounded-xl border border-border bg-bg py-1 shadow-lg">
          <button
            onClick={() => {
              setAcik(false);
              onPlanlar();
            }}
            className="flex w-full items-center gap-2.5 px-3 py-2 text-sm transition-colors hover:bg-hover"
          >
            <YildizIkonu className="size-4" />
            Planı yükselt
          </button>
          <button
            onClick={() => {
              setAcik(false);
              onAyarlar();
            }}
            className="flex w-full items-center gap-2.5 px-3 py-2 text-sm transition-colors hover:bg-hover"
          >
            <AyarIkonu className="size-4" />
            Ayarlar
          </button>
          <button
            onClick={() => {
              setAcik(false);
              onCikis();
            }}
            className="flex w-full items-center gap-2.5 px-3 py-2 text-sm transition-colors hover:bg-hover"
          >
            <CikisIkonu className="size-4" />
            Çıkış yap
          </button>
        </div>
      )}

      <button
        onClick={() => setAcik((o) => !o)}
        aria-expanded={acik}
        aria-label={`Hesap menüsü: ${kullanici.ad || kullanici.eposta}`}
        className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors hover:bg-hover"
      >
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-xs font-medium text-accent-fg">
          {basHarfler(kullanici.ad || kullanici.eposta)}
        </span>
        <span className="min-w-0 text-left">
          <span className="block truncate font-medium">
            {kullanici.ad || kullanici.eposta}
          </span>
          <span className="block text-xs text-muted">
            {kullanici.plan === "plus" ? "Plus" : "Ücretsiz"}
          </span>
        </span>
      </button>
    </div>
  );
}

export function GirisPenceresi({
  onKapat,
  onBasarili,
}: {
  onKapat: () => void;
  onBasarili: () => void;
}) {
  const [kayitModu, setKayitModu] = useState(false);
  const [ad, setAd] = useState("");
  const [eposta, setEposta] = useState("");
  const [parola, setParola] = useState("");
  const [hata, setHata] = useState("");
  const [bilgi, setBilgi] = useState("");
  const [bekliyor, setBekliyor] = useState(false);

  useEffect(() => {
    const kapat = (e: KeyboardEvent) => {
      if (e.key === "Escape") onKapat();
    };
    window.addEventListener("keydown", kapat);
    return () => window.removeEventListener("keydown", kapat);
  }, [onKapat]);

  async function gonder() {
    setHata("");
    setBilgi("");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta.trim())) {
      setHata("Geçerli bir e-posta adresi girin.");
      return;
    }
    if (parola.length < 8) {
      setHata("Parola en az 8 karakter olmalı.");
      return;
    }

    setBekliyor(true);
    const supabase = tarayiciIstemcisi();

    const sonuc = kayitModu
      ? await supabase.auth.signUp({
          email: eposta.trim(),
          password: parola,
          options: { data: { ad: ad.trim() || undefined } },
        })
      : await supabase.auth.signInWithPassword({
          email: eposta.trim(),
          password: parola,
        });

    setBekliyor(false);

    if (sonuc.error) {
      setHata(hatayiCevir(sonuc.error.message));
      return;
    }

    if (kayitModu && !sonuc.data.session) {
      setBilgi(
        "Hesabınız oluşturuldu. E-postanıza gönderilen doğrulama bağlantısına tıklayın.",
      );
      return;
    }

    onBasarili();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        onClick={onKapat}
        aria-label="Kapat"
        className="absolute inset-0 bg-black/50"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={kayitModu ? "Kayıt ol" : "Giriş yap"}
        className="relative w-full max-w-sm rounded-2xl border border-border bg-bg p-6 shadow-xl"
      >
        <button
          onClick={onKapat}
          aria-label="Kapat"
          className="absolute top-4 right-4 grid size-8 place-items-center rounded-lg text-muted transition-colors hover:bg-hover hover:text-fg"
        >
          <KapatIkonu className="size-5" />
        </button>

        <h2 className="text-lg font-semibold">
          {kayitModu ? "11 Muselum hesabı oluşturun" : "11 Muselum'a giriş yapın"}
        </h2>
        <p className="mt-1 text-sm text-muted">
          {kayitModu
            ? "E-posta ve parolanızla ücretsiz hesap açın."
            : "Hesabınızla devam edin."}
        </p>

        <div className="mt-5 space-y-3">
          {kayitModu && (
            <div>
              <label htmlFor="ad" className="block text-sm font-medium">
                Ad soyad
              </label>
              <input
                id="ad"
                value={ad}
                onChange={(e) => setAd(e.target.value)}
                autoComplete="name"
                placeholder="İsteğe bağlı"
                className="mt-1.5 w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none focus:border-fg/40 placeholder:text-muted"
              />
            </div>
          )}

          <div>
            <label htmlFor="eposta" className="block text-sm font-medium">
              E-posta
            </label>
            <input
              id="eposta"
              type="email"
              value={eposta}
              onChange={(e) => setEposta(e.target.value)}
              autoComplete="email"
              placeholder="ornek@eposta.com"
              className="mt-1.5 w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none focus:border-fg/40 placeholder:text-muted"
            />
          </div>

          <div>
            <label htmlFor="parola" className="block text-sm font-medium">
              Parola
            </label>
            <input
              id="parola"
              type="password"
              value={parola}
              onChange={(e) => setParola(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !bekliyor && gonder()}
              autoComplete={kayitModu ? "new-password" : "current-password"}
              placeholder="En az 8 karakter"
              className="mt-1.5 w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none focus:border-fg/40 placeholder:text-muted"
            />
          </div>

          {hata && <p className="text-xs text-red-500">{hata}</p>}
          {bilgi && <p className="text-xs text-green-600">{bilgi}</p>}
        </div>

        <button
          onClick={gonder}
          disabled={bekliyor}
          className="mt-5 w-full rounded-lg bg-accent py-2.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {bekliyor ? "Lütfen bekleyin…" : kayitModu ? "Hesap oluştur" : "Giriş yap"}
        </button>

        <button
          onClick={() => {
            setKayitModu((o) => !o);
            setHata("");
            setBilgi("");
          }}
          className="mt-3 w-full text-center text-sm text-muted transition-colors hover:text-fg"
        >
          {kayitModu
            ? "Zaten hesabım var, giriş yap"
            : "Hesabınız yok mu? Kayıt olun"}
        </button>
      </div>
    </div>
  );
}

function hatayiCevir(mesaj: string): string {
  const m = mesaj.toLowerCase();
  if (m.includes("invalid login credentials")) {
    return "E-posta veya parola hatalı.";
  }
  if (m.includes("already registered") || m.includes("already been registered")) {
    return "Bu e-posta ile zaten bir hesap var. Giriş yapmayı deneyin.";
  }
  if (m.includes("email not confirmed")) {
    return "E-posta adresiniz henüz doğrulanmamış. Gelen kutunuzu kontrol edin.";
  }
  if (m.includes("password")) {
    return "Parola yeterince güçlü değil. Daha uzun bir parola deneyin.";
  }
  if (m.includes("rate limit") || m.includes("too many")) {
    return "Çok fazla deneme yapıldı. Bir süre sonra tekrar deneyin.";
  }
  return "Giriş yapılamadı. Lütfen tekrar deneyin.";
}
