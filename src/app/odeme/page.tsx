"use client";

import { useState } from "react";
import Link from "next/link";
import { useOturum } from "@/lib/oturum";
import { PLUS_OZELLIKLERI, PLUS_FIYAT } from "@/lib/planlar";
import { KalkanIkonu, OnayIkonu, YildizIkonu } from "@/components/Ikonlar";

export default function OdemeSayfasi() {
  const { kullanici, yukleniyor } = useOturum();
  const [bekliyor, setBekliyor] = useState(false);
  const [hata, setHata] = useState("");
  const [ayrinti, setAyrinti] = useState("");

  async function odemeyeGec() {
    setHata("");
    setAyrinti("");
    setBekliyor(true);

    try {
      const yanit = await fetch("/api/odeme/baslat", { method: "POST" });
      const veri = await yanit.json();

      if (!yanit.ok) {
        setHata(veri.hata ?? "Ödeme başlatılamadı.");
        setAyrinti(veri.ayrinti ?? "");
        return;
      }

      window.location.href = veri.url;
    } catch {
      setHata("Ödeme başlatılamadı. Bağlantınızı kontrol edin.");
    } finally {
      setBekliyor(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center px-4 py-12">
      <Link
        href="/"
        className="mb-6 text-sm text-muted transition-colors hover:text-fg"
      >
        ← 11 Muselum&apos;a dön
      </Link>

      <div className="rounded-2xl border border-border p-6">
        <div className="flex items-center gap-2">
          <YildizIkonu className="size-5" />
          <h1 className="text-lg font-semibold">11 Muselum Plus</h1>
        </div>

        <p className="mt-3">
          <span className="text-3xl font-semibold">{PLUS_FIYAT}</span>{" "}
          <span className="text-sm text-muted">/ aylık</span>
        </p>

        <ul className="mt-5 space-y-2">
          {PLUS_OZELLIKLERI.map((ozellik) => (
            <li key={ozellik} className="flex items-start gap-2 text-sm">
              <OnayIkonu className="mt-0.5 size-4 shrink-0 text-muted" />
              {ozellik}
            </li>
          ))}
        </ul>

        {hata && (
          <div className="mt-5 rounded-lg bg-red-500/10 px-3 py-2.5">
            <p className="text-sm text-red-500">{hata}</p>
            {ayrinti && <p className="mt-1 text-xs text-muted">{ayrinti}</p>}
          </div>
        )}

        {yukleniyor ? (
          <div className="mt-6 h-11 animate-pulse rounded-lg bg-surface" />
        ) : !kullanici ? (
          <div className="mt-6 rounded-lg border border-border px-4 py-3 text-sm text-muted">
            Ödemeye geçmek için önce{" "}
            <Link href="/" className="font-medium text-fg underline">
              giriş yapın
            </Link>
            .
          </div>
        ) : kullanici.plan === "plus" ? (
          <p className="mt-6 rounded-lg bg-surface px-4 py-3 text-sm">
            Plus aboneliğiniz etkin. Teşekkürler.
          </p>
        ) : (
          <button
            onClick={odemeyeGec}
            disabled={bekliyor}
            className="mt-6 w-full rounded-lg bg-accent py-3 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {bekliyor ? "Yönlendiriliyor…" : "Ödemeye geç"}
          </button>
        )}

        <p className="mt-4 flex items-start gap-1.5 text-xs leading-relaxed text-muted">
          <KalkanIkonu className="mt-0.5 size-3.5 shrink-0" />
          Kart bilgileriniz 11 Muselum&apos;a hiç ulaşmaz; ödeme, sağlayıcının
          kendi güvenli sayfasında alınır. Aboneliğinizi istediğiniz zaman
          iptal edebilirsiniz.
        </p>
      </div>
    </div>
  );
}
