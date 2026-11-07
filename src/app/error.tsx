"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[11 Muselum Error Boundary]", error);
  }, [error]);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 text-center">
      <div className="mx-auto max-w-md space-y-4">
        <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
          <svg
            className="size-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-fg">
          Beklenmeyen Bir Hata Oluştu
        </h1>
        <p className="text-sm text-muted">
          İşlem gerçekleştirilirken bir sorun meydana geldi. Lütfen tekrar
          deneyin veya sayfayı yenileyin.
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
          <button
            onClick={() => reset()}
            className="inline-flex h-10 items-center justify-center rounded-xl bg-fg px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Tekrar Dene
          </button>
          <a
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-xl border border-border px-5 text-sm font-medium text-fg transition-colors hover:bg-hover"
          >
            Ana Sayfaya Dön
          </a>
        </div>
      </div>
    </div>
  );
}
