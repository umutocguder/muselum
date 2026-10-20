"use client";

import { useEffect, useState } from "react";
import type { Ayarlar, TemaTercihi } from "@/lib/types";
import { KalkanIkonu, KapatIkonu } from "@/components/Ikonlar";

type Props = {
  ayarlar: Ayarlar;
  onDegistir: (ayarlar: Ayarlar) => void;
  onKapat: () => void;
  onTumunuSil: () => void;
};

const TEMALAR: { deger: TemaTercihi; etiket: string }[] = [
  { deger: "sistem", etiket: "Sistem" },
  { deger: "acik", etiket: "Açık" },
  { deger: "koyu", etiket: "Koyu" },
];

export function AyarPenceresi({
  ayarlar,
  onDegistir,
  onKapat,
  onTumunuSil,
}: Props) {
  const [modeller, setModeller] = useState<string[]>([]);
  const [modelHatasi, setModelHatasi] = useState("");
  const [silOnayi, setSilOnayi] = useState(false);

  useEffect(() => {
    const kapat = (e: KeyboardEvent) => {
      if (e.key === "Escape") onKapat();
    };
    window.addEventListener("keydown", kapat);
    return () => window.removeEventListener("keydown", kapat);
  }, [onKapat]);

  useEffect(() => {
    let iptal = false;
    fetch("/api/modeller")
      .then((r) => r.json())
      .then((veri: { modeller?: string[]; error?: string }) => {
        if (iptal) return;
        if (veri.modeller?.length) setModeller(veri.modeller);
        else setModelHatasi(veri.error ?? "Model listesi alınamadı.");
      })
      .catch(() => {
        if (!iptal) setModelHatasi("Model listesi alınamadı.");
      });
    return () => {
      iptal = true;
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        onClick={onKapat}
        aria-label="Ayarları kapat"
        className="absolute inset-0 bg-black/50"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Ayarlar"
        className="relative flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-border bg-bg shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-base font-semibold">Ayarlar</h2>
          <button
            onClick={onKapat}
            aria-label="Kapat"
            className="grid size-8 place-items-center rounded-lg text-muted transition-colors hover:bg-hover hover:text-fg"
          >
            <KapatIkonu className="size-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
          <section>
            <label
              htmlFor="tema"
              className="block text-sm font-medium"
            >
              Görünüm
            </label>
            <p className="mt-0.5 text-xs text-muted">
              Sistem seçilirse cihazınızın karanlık mod ayarı kullanılır.
            </p>
            <div className="mt-2 flex gap-1.5">
              {TEMALAR.map((t) => (
                <button
                  key={t.deger}
                  onClick={() => onDegistir({ ...ayarlar, tema: t.deger })}
                  className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                    ayarlar.tema === t.deger
                      ? "border-fg bg-surface font-medium"
                      : "border-border hover:bg-hover"
                  }`}
                >
                  {t.etiket}
                </button>
              ))}
            </div>
          </section>

          <section>
            <label htmlFor="model" className="block text-sm font-medium">
              Model
            </label>
            <p className="mt-0.5 text-xs text-muted">
              Boş bırakılırsa sunucudaki varsayılan model kullanılır.
            </p>
            <select
              id="model"
              value={ayarlar.model}
              onChange={(e) =>
                onDegistir({ ...ayarlar, model: e.target.value })
              }
              className="mt-2 w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none focus:border-fg/40"
            >
              <option value="">Varsayılan</option>
              {modeller.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            {modelHatasi && (
              <p className="mt-1.5 text-xs text-muted">{modelHatasi}</p>
            )}
          </section>

          <section>
            <label htmlFor="yonerge" className="block text-sm font-medium">
              Ek yönerge
            </label>
            <p className="mt-0.5 text-xs text-muted">
              Her cevapta dikkate alınmasını istediğiniz kişisel tercihler.
              Örnek: &quot;Cevapları daha kısa tut&quot; veya &quot;Her zaman
              ilgili kanun maddesini yaz&quot;.
            </p>
            <textarea
              id="yonerge"
              value={ayarlar.ekYonerge}
              onChange={(e) =>
                onDegistir({ ...ayarlar, ekYonerge: e.target.value })
              }
              rows={3}
              maxLength={1000}
              placeholder="İsteğe bağlı"
              className="mt-2 w-full resize-none rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none focus:border-fg/40 placeholder:text-muted"
            />
          </section>

          <section>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={ayarlar.enterIleGonder}
                onChange={(e) =>
                  onDegistir({ ...ayarlar, enterIleGonder: e.target.checked })
                }
                className="mt-0.5 size-4 accent-fg"
              />
              <span>
                <span className="block text-sm font-medium">
                  Enter ile gönder
                </span>
                <span className="block text-xs text-muted">
                  Kapalıyken mesaj Cmd/Ctrl + Enter ile gönderilir, Enter satır
                  atlar.
                </span>
              </span>
            </label>
          </section>

          <section className="border-t border-border pt-5">
            <p className="flex items-center gap-2 text-sm font-medium">
              <KalkanIkonu className="size-4" />
              Gizlilik ve güvenlik
            </p>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted">
              <li>
                Sohbetleriniz ve yüklediğiniz belgeler yalnızca bu tarayıcıda
                saklanır. 11 Muselum sunucularında hesabınıza bağlı hiçbir kayıt
                tutulmaz.
              </li>
              <li>
                Belgelerinizin metni, cevabı üretmek için Google Gemini API&apos;ye
                iletilir ve işlem bitince sunucuda tutulmaz. Reklam amacıyla
                kullanılmaz, üçüncü taraflara satılmaz veya devredilmez.
              </li>
              <li>
                Bağlantı uçtan uca TLS ile şifrelenir. Tarayıcı verilerinizi
                silerseniz geçmiş tamamen ortadan kalkar.
              </li>
              <li>
                Yine de dosya adı, TC kimlik numarası gibi gereksiz kişisel
                verileri belgelerden çıkarmanız önerilir.
              </li>
            </ul>
          </section>

          <section className="border-t border-border pt-5">
            <p className="text-sm font-medium">Verileri sil</p>
            <p className="mt-0.5 text-xs text-muted">
              Tüm sohbet geçmişi yalnızca bu tarayıcıda saklanır. Silinen
              sohbetler geri getirilemez.
            </p>
            {silOnayi ? (
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => {
                    onTumunuSil();
                    setSilOnayi(false);
                  }}
                  className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
                >
                  Evet, hepsini sil
                </button>
                <button
                  onClick={() => setSilOnayi(false)}
                  className="rounded-lg border border-border px-3 py-1.5 text-sm transition-colors hover:bg-hover"
                >
                  Vazgeç
                </button>
              </div>
            ) : (
              <button
                onClick={() => setSilOnayi(true)}
                className="mt-2 rounded-lg border border-border px-3 py-1.5 text-sm transition-colors hover:bg-hover"
              >
                Tüm sohbetleri sil
              </button>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
