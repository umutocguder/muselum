import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: "11 Muselum platformu Gizlilik Politikası ve Veri İşleme Prensipleri.",
};

export default function GizlilikPolitikasi() {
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
            Gizlilik Politikası
          </h1>
          <p className="text-sm text-muted">
            Son Güncelleme Tarihi: 20 Ekim 2026
          </p>

          <p className="leading-relaxed">
            11 Muselum olarak kullanıcılarımızın gizliliğine ve verilerinin
            güvenliğine azami önem veriyoruz. Bu Gizlilik Politikası, platformumuzu
            kullanırken toplanan, işlenen ve saklanan verilere ilişkin prensipleri
            açıklamaktadır.
          </p>

          <h2 className="text-xl font-bold tracking-tight">
            1. Veri Saklama Mantığı (Yerel Öncelikli Gizlilik)
          </h2>
          <p className="leading-relaxed">
            11 Muselum, kullanıcı gizliliğini temel alan bir mimariyle tasarlanmıştır.
            Sohbet geçmişiniz, yüklediğiniz belgeler (.udf, .pdf, .docx vb.) ve
            ses kayıtlarınız 11 Muselum sunucularında kalıcı olarak saklanmaz. Tüm
            sohbet verileriniz ve uygulama ayarlarınız yalnızca kullandığınız
            tarayıcının yerel hafızasında (<code>localStorage</code>) tutulur.
          </p>

          <h2 className="text-xl font-bold tracking-tight">
            2. Yapay Zekâ Sağlayıcısı ve Veri İletimi
          </h2>
          <p className="leading-relaxed">
            Sorularınıza mevzuat bazlı akıllı cevaplar üretebilmek için ilettiğiniz
            mesajlar ve eklediğiniz belgeler güvenli şifreli (TLS/SSL) bağlantı
            üzerinden <strong>Google Gemini API</strong> altyapısına iletilir.
            Google API katmanındaki veri işleme standartları kurumsal şartlara tabidir.
          </p>

          <h2 className="text-xl font-bold tracking-tight">
            3. Üyelik ve Ödeme Bilgileri
          </h2>
          <p className="leading-relaxed">
            Hesap oluşturmanız halinde e-posta adresiniz ve kullanıcı adınız Supabase
            altyapısında güvenli biçimde saklanır. Abonelik satın alımlarınızda
            kredi kartı ve ödeme bilgileriniz doğrudan uluslararası ödeme sağlayıcısı
            Stripe altyapısında işlenir. 11 Muselum kredi kartı bilgilerinizi asla
            görmez ve kaydetmez.
          </p>

          <h2 className="text-xl font-bold tracking-tight">
            4. Çerezler ve Analitik
          </h2>
          <p className="leading-relaxed">
            Sistemde yalnızca oturum güvenliğini sağlamak için gerekli teknik çerezler
            kullanılmaktadır. Üçüncü taraf reklam ve takip çerezleri kullanılmaz.
          </p>

          <h2 className="text-xl font-bold tracking-tight">5. İletişim</h2>
          <p className="leading-relaxed">
            Gizlilik politikamızla ilgili soru ve talepleriniz için{" "}
            <a href="mailto:destek@11hopem.com" className="underline">
              destek@11hopem.com
            </a>{" "}
            adresi üzerinden bizimle iletişime geçebilirsiniz.
          </p>
        </article>
      </main>
    </div>
  );
}
