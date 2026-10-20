import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kullanım Şartları ve Sorumluluk Reddi",
  description: "11 Muselum platformu Kullanım Koşulları ve Hukuki Sorumluluk Reddi Bildirimi.",
};

export default function KullanimSartlari() {
  return (
    <div className="min-h-dvh bg-background text-fg">
      <header className="border-b border-border bg-panel px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link href="/" className="text-lg font-bold tracking-tight text-fg">
            11 Muselum
          </Link>
          <Link
            href="/"
            className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-hover hover:text-fg"
          >
            ← Sohbete Dön
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-8">
        <article className="prose prose-zinc dark:prose-invert max-w-none space-y-6">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Kullanım Şartları ve Sorumluluk Reddi
          </h1>
          <p className="text-sm text-muted">
            Son Güncelleme Tarihi: 20 Ekim 2026
          </p>

          <p className="leading-relaxed">
            11 Muselum platformuna erişerek veya platformu kullanarak aşağıdaki kullanım
            şartlarını kabul etmiş sayılırsınız. Lütfen bu koşulları dikkatlice okuyunuz.
          </p>

          <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-5 text-amber-900 dark:text-amber-200">
            <h3 className="text-lg font-bold text-amber-950 dark:text-amber-100">
              ⚠️ ÖNEMLİ HUKUKİ SORUMLULUK REDDİ BİLDİRİMİ
            </h3>
            <p className="mt-2 text-sm leading-relaxed">
              11 Muselum, Türk mevzuatı tabanlı bir yapay zekâ sohbet asistanıdır.
              Platform tarafından üretilen yanıtlar, kanun maddesi atıfları, dilekçe
              taslakları ve hukuki analizler <strong>yalnızca genel bilgilendirme</strong>{" "}
              ve ön araştırma amacına yöneliktir.
              <br />
              <br />
              11 Muselum bir hukuk bürosu veya avukat değildir. Üretilen çıktılar resmi
              avukat tavsiyesi, hukuki mütalaa veya resmi bağlayıcılığı olan karar
              yerine geçmez. Mevzuat sık değiştiği için kritik uyuşmazlıklarda resmi
              gazete ve güncel mevzuat teyit edilmeli, ruhsatlı bir avukata danışılmalıdır.
              Üretilen içeriklerin kullanımından doğabilecek doğrudan veya dolaylı
              zararlardan 11 Muselum sorumlu tutulamaz.
            </p>
          </div>

          <h2 className="text-xl font-bold tracking-tight">
            1. Hizmet Kullanım Kuralları
          </h2>
          <ul className="list-disc space-y-2 pl-6 text-muted">
            <li>
              Platformu suç teşkil eden, delil karartmayı amaçlayan veya hukuka aykırı
              eylemler için kullanamazsınız.
            </li>
            <li>
              Sistemin çalışma güvenliğini tehdit edecek otomatik tarama, bot kullanımı
              veya API limitlerini aşmaya yönelik saldırı eylemlerinde bulunamazsınız.
            </li>
            <li>
              Hesap güvenliğinizden ve şifrenizin gizliliğinden kullanıcı kendisi
              sorumludur.
            </li>
          </ul>

          <h2 className="text-xl font-bold tracking-tight">
            2. Fikri Mülkiyet Hakları
          </h2>
          <p className="leading-relaxed">
            11 Muselum platformunun tasarımı, kaynak kodları, logosu, altyapısı ve özgün
            sistem prompt bileşenleri 11 Muselum ve 11Hopem&apos;e aittir. İzinsiz kopyalanamaz veya ticari
            olarak yeniden satılamaz.
          </p>

          <h2 className="text-xl font-bold tracking-tight">
            3. Hizmet Değişiklikleri ve Fesih
          </h2>
          <p className="leading-relaxed">
            11 Muselum, sunulan hizmet özelliklerini, fiyatlandırma paketlerini veya kullanım
            şartlarını önceden haber vermeksizin güncelleme hakkını saklı tutar.
          </p>
        </article>
      </main>
    </div>
  );
}
