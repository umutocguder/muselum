"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Kullanici, Sohbet } from "@/lib/types";
import { HesapAlani } from "@/components/Hesap";
import {
  AramaIkonu,
  CopIkonu,
  KalemIkonu,
  PanelIkonu,
  YeniSohbetIkonu,
  YildizIkonu,
} from "@/components/Ikonlar";

type Props = {
  sohbetler: Sohbet[];
  aktifId: string | null;
  acik: boolean;
  onKapat: () => void;
  onYeniSohbet: () => void;
  onSec: (id: string) => void;
  onSil: (id: string) => void;
  onYenidenAdlandir: (id: string, baslik: string) => void;
  onAyarlar: () => void;
  kullanici: Kullanici | null;
  onGiris: () => void;
  onCikis: () => void;
  onPlanlar: () => void;
};

export function YanPanel({
  sohbetler,
  aktifId,
  acik,
  onKapat,
  onYeniSohbet,
  onSec,
  onSil,
  onYenidenAdlandir,
  onAyarlar,
  kullanici,
  onGiris,
  onCikis,
  onPlanlar,
}: Props) {
  const [arama, setArama] = useState("");
  const [duzenlenen, setDuzenlenen] = useState<string | null>(null);
  const [taslak, setTaslak] = useState("");

  const liste = useMemo(() => {
    const sorgu = arama.trim().toLocaleLowerCase("tr");
    const suzulmus = sorgu
      ? sohbetler.filter(
          (s) =>
            s.baslik.toLocaleLowerCase("tr").includes(sorgu) ||
            s.mesajlar.some((m) =>
              m.icerik.toLocaleLowerCase("tr").includes(sorgu),
            ),
        )
      : sohbetler;
    return [...suzulmus].sort((a, b) => b.guncellenme - a.guncellenme);
  }, [sohbetler, arama]);

  function adiKaydet(id: string) {
    const yeni = taslak.trim();
    if (yeni) onYenidenAdlandir(id, yeni);
    setDuzenlenen(null);
  }

  return (
    <>
      {acik && (
        <button
          onClick={onKapat}
          aria-label="Menüyü kapat"
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-border bg-panel transition-transform md:static md:translate-x-0 ${
          acik ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-2 p-3">
          <span className="px-2 text-[15px] font-semibold tracking-tight">
            11 Muselum
          </span>
          <button
            onClick={onKapat}
            aria-label="Kenar çubuğunu kapat"
            className="grid size-8 place-items-center rounded-lg text-muted transition-colors hover:bg-hover hover:text-fg md:hidden"
          >
            <PanelIkonu className="size-5" />
          </button>
        </div>

        <div className="px-3">
          <button
            onClick={onYeniSohbet}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors hover:bg-hover"
          >
            <YeniSohbetIkonu className="size-4.5" />
            Yeni sohbet
          </button>

          <div className="mt-1 flex items-center gap-2.5 rounded-lg px-2.5 py-2 focus-within:bg-hover">
            <AramaIkonu className="size-4.5 shrink-0 text-muted" />
            <input
              value={arama}
              onChange={(e) => setArama(e.target.value)}
              placeholder="Sohbetlerde ara"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
            />
          </div>
        </div>

        <nav className="mt-2 flex-1 overflow-y-auto px-3 pb-2">
          {liste.length === 0 ? (
            <p className="px-2.5 py-6 text-sm text-muted">
              {arama.trim() ? "Sonuç bulunamadı." : "Henüz sohbet yok."}
            </p>
          ) : (
              <div className="mb-3">
                <p className="px-2.5 py-1.5 text-xs font-medium text-muted">
                  Son konuşmalar
                </p>
                <ul className="space-y-0.5">
                  {liste.map((sohbet) => {
                    const aktif = sohbet.id === aktifId;
                    return (
                      <li key={sohbet.id} className="group relative">
                        {duzenlenen === sohbet.id ? (
                          <input
                            autoFocus
                            value={taslak}
                            onChange={(e) => setTaslak(e.target.value)}
                            onBlur={() => adiKaydet(sohbet.id)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") adiKaydet(sohbet.id);
                              if (e.key === "Escape") setDuzenlenen(null);
                            }}
                            className="w-full rounded-lg border border-border bg-bg px-2.5 py-2 text-sm outline-none"
                          />
                        ) : (
                          <>
                            <button
                              onClick={() => onSec(sohbet.id)}
                              className={`w-full truncate rounded-lg py-2 pr-14 pl-2.5 text-left text-sm transition-colors ${
                                aktif ? "bg-hover" : "hover:bg-hover"
                              }`}
                            >
                              {sohbet.baslik}
                            </button>
                            <span
                              className={`absolute top-1/2 right-1 flex -translate-y-1/2 gap-0.5 ${
                                aktif
                                  ? "opacity-100"
                                  : "opacity-0 group-hover:opacity-100 focus-within:opacity-100"
                              }`}
                            >
                              <button
                                onClick={() => {
                                  setTaslak(sohbet.baslik);
                                  setDuzenlenen(sohbet.id);
                                }}
                                aria-label="Yeniden adlandır"
                                title="Yeniden adlandır"
                                className="grid size-7 place-items-center rounded-md text-muted transition-colors hover:bg-surface hover:text-fg"
                              >
                                <KalemIkonu className="size-3.5" />
                              </button>
                              <button
                                onClick={() => onSil(sohbet.id)}
                                aria-label="Sohbeti sil"
                                title="Sil"
                                className="grid size-7 place-items-center rounded-md text-muted transition-colors hover:bg-surface hover:text-fg"
                              >
                                <CopIkonu className="size-3.5" />
                              </button>
                            </span>
                          </>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
          )}
        </nav>

        <div className="space-y-2 border-t border-border p-3">
          {kullanici?.plan !== "plus" && (
            <button
              onClick={onPlanlar}
              aria-label="Plus'ı ücretsiz dene"
              className="flex w-full items-start gap-2.5 rounded-lg border border-border px-2.5 py-2.5 text-left transition-colors hover:bg-hover"
            >
              <YildizIkonu className="mt-0.5 size-4.5 shrink-0" />
              <span>
                <span className="block text-sm font-medium">
                  Plus&apos;ı ücretsiz dene
                </span>
                <span className="block text-xs text-muted">
                  Daha güçlü model, öncelikli işleme
                </span>
              </span>
            </button>
          )}

          <HesapAlani
            kullanici={kullanici}
            onGiris={onGiris}
            onCikis={onCikis}
            onAyarlar={onAyarlar}
            onPlanlar={onPlanlar}
          />

          <div className="flex items-center justify-center gap-2 pt-1 text-[11px] text-muted">
            <Link href="/gizlilik" className="hover:underline hover:text-fg">
              Gizlilik
            </Link>
            <span>•</span>
            <Link href="/kvkk" className="hover:underline hover:text-fg">
              KVKK
            </Link>
            <span>•</span>
            <Link href="/kullanim-sartlari" className="hover:underline hover:text-fg">
              Şartlar
            </Link>
          </div>

          <p className="px-2.5 pt-0.5 text-center text-[11px] text-muted">
            <a
              href="https://11hopem.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline hover:text-fg transition-colors"
            >
              powered by 11Hopem
            </a>
          </p>
        </div>
      </aside>
    </>
  );
}
