"use client";

import { useEffect } from "react";
import type { Kullanici } from "@/lib/types";
import Link from "next/link";
import {
  PLUS_FIYAT,
  PLUS_OZELLIKLERI,
  UCRETSIZ_FIYAT,
  UCRETSIZ_OZELLIKLERI,
} from "@/lib/planlar";
import { KapatIkonu, OnayIkonu, YildizIkonu } from "@/components/Ikonlar";

const PLANLAR = [
  {
    ad: "Ücretsiz",
    fiyat: UCRETSIZ_FIYAT,
    donem: "sonsuza dek",
    ozellikler: UCRETSIZ_OZELLIKLERI,
  },
  {
    ad: "Plus",
    fiyat: PLUS_FIYAT,
    donem: "aylık",
    vurgulu: true,
    ozellikler: PLUS_OZELLIKLERI,
  },
];

export function PlanPenceresi({
  kullanici,
  onKapat,
}: {
  kullanici: Kullanici | null;
  onKapat: () => void;
}) {
  useEffect(() => {
    const kapat = (e: KeyboardEvent) => {
      if (e.key === "Escape") onKapat();
    };
    window.addEventListener("keydown", kapat);
    return () => window.removeEventListener("keydown", kapat);
  }, [onKapat]);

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
        aria-label="Planlar"
        className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border bg-bg shadow-xl"
      >
        <div className="flex items-start justify-between border-b border-border px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold">Planınızı yükseltin</h2>
            <p className="mt-0.5 text-sm text-muted">
              Şu anki planınız:{" "}
              <strong className="font-medium text-fg">
                {kullanici?.plan === "plus" ? "Plus" : "Ücretsiz"}
              </strong>
            </p>
          </div>
          <button
            onClick={onKapat}
            aria-label="Kapat"
            className="grid size-8 place-items-center rounded-lg text-muted transition-colors hover:bg-hover hover:text-fg"
          >
            <KapatIkonu className="size-5" />
          </button>
        </div>

        <div className="grid gap-4 overflow-y-auto p-6 sm:grid-cols-2">
          {PLANLAR.map((plan) => (
            <div
              key={plan.ad}
              className={`rounded-xl border p-5 ${
                plan.vurgulu ? "border-fg/40" : "border-border"
              }`}
            >
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{plan.ad}</h3>
                {plan.vurgulu && (
                  <YildizIkonu className="size-4 text-accent" />
                )}
              </div>
              <p className="mt-2">
                <span className="text-2xl font-semibold">{plan.fiyat}</span>{" "}
                <span className="text-sm text-muted">/ {plan.donem}</span>
              </p>

              <ul className="mt-4 space-y-2">
                {plan.ozellikler.map((ozellik) => (
                  <li key={ozellik} className="flex items-start gap-2 text-sm">
                    <OnayIkonu className="mt-0.5 size-4 shrink-0 text-muted" />
                    {ozellik}
                  </li>
                ))}
              </ul>

              {plan.vurgulu ? (
                kullanici?.plan === "plus" ? (
                  <p className="mt-5 rounded-lg bg-surface py-2.5 text-center text-sm text-muted">
                    Aboneliğiniz etkin
                  </p>
                ) : (
                  <Link
                    href="/odeme"
                    onClick={onKapat}
                    className="mt-5 block w-full rounded-lg bg-accent py-2.5 text-center text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
                  >
                    Plus&apos;a geç
                  </Link>
                )
              ) : (
                <button
                  disabled
                  className="mt-5 w-full cursor-default rounded-lg border border-border py-2.5 text-sm text-muted"
                >
                  Mevcut planınız
                </button>
              )}
            </div>
          ))}
        </div>

        <p className="border-t border-border px-6 py-4 text-xs leading-relaxed text-muted">
          Ödeme, sağlayıcının kendi güvenli sayfasında alınır; kart bilgileriniz
          11 Muselum sunucularına hiç ulaşmaz. Aboneliğinizi istediğiniz zaman
          iptal edebilirsiniz.
        </p>
      </div>
    </div>
  );
}
