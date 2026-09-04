"use client";

import type { Ek } from "@/lib/types";
import { boyutYazisi } from "@/lib/dosya";
import { BelgeIkonu, KapatIkonu, SesDalgaIkonu } from "@/components/Ikonlar";

function EkKarti({ ek, onSil }: { ek: Ek; onSil?: () => void }) {
  const aciklama =
    ek.tur === "ses"
      ? "Ses kaydı"
      : ek.metin
        ? `${ek.metin.length.toLocaleString("tr")} karakter`
        : boyutYazisi(ek.boyut);

  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-border bg-surface py-2 pr-2 pl-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-bg text-muted">
        {ek.tur === "ses" ? (
          <SesDalgaIkonu className="size-4" />
        ) : (
          <BelgeIkonu className="size-4" />
        )}
      </span>
      <span className="min-w-0">
        <span className="block max-w-45 truncate text-sm">{ek.ad}</span>
        <span className="block text-xs text-muted">{aciklama}</span>
      </span>
      {onSil && (
        <button
          onClick={onSil}
          aria-label={`${ek.ad} ekini kaldır`}
          className="grid size-6 shrink-0 place-items-center rounded-md text-muted transition-colors hover:bg-hover hover:text-fg"
        >
          <KapatIkonu className="size-3.5" />
        </button>
      )}
    </div>
  );
}

export function EkListesi({
  ekler,
  onSil,
}: {
  ekler: Ek[];
  onSil?: (id: string) => void;
}) {
  if (ekler.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {ekler.map((ek) => (
        <EkKarti
          key={ek.id}
          ek={ek}
          onSil={onSil ? () => onSil(ek.id) : undefined}
        />
      ))}
    </div>
  );
}
