import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 text-center">
      <div className="mx-auto max-w-md space-y-4">
        <h1 className="text-7xl font-extrabold tracking-tight text-muted/30">
          404
        </h1>
        <h2 className="text-2xl font-bold tracking-tight text-fg">
          Sayfa Bulunamadı
        </h2>
        <p className="text-sm text-muted">
          Aradığınız sayfa kaldırılmış, adı değiştirilmiş veya geçici olarak
          kullanım dışı kalmış olabilir.
        </p>
        <div>
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-xl bg-fg px-6 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Sohbete Dön
          </Link>
        </div>
      </div>
    </div>
  );
}
