"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useOturum } from "@/lib/oturum";
import { OnayIkonu } from "@/components/Ikonlar";

export default function OdemeSonucSayfasi() {
  const { kullanici, yenile } = useOturum();
  const [deneme, setDeneme] = useState(0);

  // Abonelik, sağlayıcının webhook'u işlendikten sonra etkinleşir; kısa süre bekle.
  useEffect(() => {
    if (kullanici?.plan === "plus" || deneme >= 6) return;
    const zaman = setTimeout(() => {
      yenile();
      setDeneme((d) => d + 1);
    }, 2000);
    return () => clearTimeout(zaman);
  }, [kullanici?.plan, deneme, yenile]);

  const etkin = kullanici?.plan === "plus";

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-4 py-12 text-center">
      <div className="mx-auto grid size-12 place-items-center rounded-full bg-surface">
        <OnayIkonu className="size-6" />
      </div>

      <h1 className="mt-4 text-xl font-semibold">
        {etkin ? "Plus aboneliğiniz etkin" : "Ödemeniz alındı"}
      </h1>

      <p className="mt-2 text-sm text-muted">
        {etkin
          ? "Artık Plus özelliklerini kullanabilirsiniz."
          : deneme >= 6
            ? "Aboneliğiniz birkaç dakika içinde etkinleşecek. Sorun sürerse bize yazın."
            : "Aboneliğiniz etkinleştiriliyor…"}
      </p>

      <Link
        href="/"
        className="mx-auto mt-6 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
      >
        11 Muselum&apos;a dön
      </Link>
    </div>
  );
}
