"use client";

import { useState } from "react";
import type { Mesaj } from "@/lib/types";
import { Markdown } from "@/components/Markdown";
import { EkListesi } from "@/components/Ekler";
import { KopyalaIkonu, OnayIkonu } from "@/components/Ikonlar";

function KopyalaDugmesi({ metin }: { metin: string }) {
  const [kopyalandi, setKopyalandi] = useState(false);

  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(metin);
          setKopyalandi(true);
          setTimeout(() => setKopyalandi(false), 1500);
        } catch {
          // Pano erişimi reddedilirse sessizce geç.
        }
      }}
      aria-label={kopyalandi ? "Kopyalandı" : "Cevabı kopyala"}
      title={kopyalandi ? "Kopyalandı" : "Kopyala"}
      className="grid size-7 place-items-center rounded-md text-muted transition-colors hover:bg-hover hover:text-fg"
    >
      {kopyalandi ? (
        <OnayIkonu className="size-4" />
      ) : (
        <KopyalaIkonu className="size-4" />
      )}
    </button>
  );
}

export function MesajListesi({
  mesajlar,
  yaziliyor,
}: {
  mesajlar: Mesaj[];
  yaziliyor: boolean;
}) {
  return (
    <div className="space-y-6">
      {mesajlar.map((mesaj, i) =>
        mesaj.rol === "user" ? (
          <div key={mesaj.id} className="flex flex-col items-end gap-2">
            {mesaj.ekler && mesaj.ekler.length > 0 && (
              <div className="max-w-[85%]">
                <EkListesi ekler={mesaj.ekler} />
              </div>
            )}
            {mesaj.icerik && (
              <div className="max-w-[85%] rounded-3xl bg-surface px-5 py-2.5 text-[15px] whitespace-pre-wrap">
                {mesaj.icerik}
              </div>
            )}
          </div>
        ) : (
          <div key={mesaj.id} className="group">
            <div className="text-[15px] leading-7 [overflow-wrap:anywhere]">
              <Markdown text={mesaj.icerik} />
            </div>
            {mesaj.icerik !== "" &&
              !(yaziliyor && i === mesajlar.length - 1) && (
                <div className="mt-1 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
                  <KopyalaDugmesi metin={mesaj.icerik} />
                </div>
              )}
          </div>
        ),
      )}

      {yaziliyor && mesajlar[mesajlar.length - 1]?.icerik === "" && (
        <div className="flex items-center gap-1.5">
          <span className="size-2 animate-bounce rounded-full bg-muted [animation-delay:-0.3s]" />
          <span className="size-2 animate-bounce rounded-full bg-muted [animation-delay:-0.15s]" />
          <span className="size-2 animate-bounce rounded-full bg-muted" />
        </div>
      )}
    </div>
  );
}
