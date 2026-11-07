import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description: "11 Muselum 6698 Sayılı Kişisel Verilerin Korunması Kanunu Aydınlatma Metni.",
};

export default function KvkkMetni() {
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
            KVKK Aydınlatma Metni
          </h1>
          <p className="text-sm text-muted">
            6698 Sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") Uyarınca Bilgilendirme
          </p>

          <p className="leading-relaxed">
            11 Muselum ("Veri Sorumlusu") olarak, 6698 sayılı Kişisel Verilerin Korunması
            Kanunu uyarınca, hizmetlerimizden faydalanan kullanıcılarımızın kişisel
            verilerinin korunması ve işlenmesi süreçlerinde şeffaflığı sağlamayı hedefliyoruz.
          </p>

          <h2 className="text-xl font-bold tracking-tight">
            1. İşlenen Kişisel Veriler ve İşleme Amaçları
          </h2>
          <ul className="list-disc space-y-2 pl-6 text-muted">
            <li>
              <strong className="text-fg">Kimlik ve İletişim Verileri:</strong> Hesap
              oluşturma sırasında sağlanan ad, soyad ve e-posta adresi (Hesap
              yönetimi ve destek süreçleri için).
            </li>
            <li>
              <strong className="text-fg">Müşteri İşlem ve Ödeme Verileri:</strong>{" "}
              Abonelik planı bilgisi, ödeme durum kayıtları (Mevzuat uyarınca mali
              yükümlülüklerin yerine getirilmesi için).
            </li>
            <li>
              <strong className="text-fg">İşlem Güvenliği Verileri:</strong> IP adresi
              ve sistem erişim logları (Kötüye kullanımın engellenmesi ve bilgi
              güvenliği için).
            </li>
          </ul>

          <h2 className="text-xl font-bold tracking-tight">
            2. Kişisel Verilerin Aktarılması
          </h2>
          <p className="leading-relaxed">
            Kişisel verileriniz, kanunda belirtilen güvenlik esaslarına uygun olarak;
            ödeme işlemlerinin tamamlanabilmesi için ödeme kuruluşlarına (Stripe) ve
            yapay zekâ sohbet altyapısının sağlanabilmesi amacıyla güvenli sunucu
            sağlayıcılarına iletilebilir. Yasal zorunluluklar dışında verileriniz 3.
            şahıslara satılmaz ve aktarılmaz.
          </p>

          <h2 className="text-xl font-bold tracking-tight">
            3. KVKK Madde 11 Kapsamındaki Haklarınız
          </h2>
          <p className="leading-relaxed">
            Veri sahibi olarak KVKK’nın 11. maddesi uyarınca aşağıdaki haklara sahipsiniz:
          </p>
          <ul className="list-disc space-y-1.5 pl-6 text-muted">
            <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
            <li>Kişisel verileriniz işlenmişse buna ilişkin bilgi talep etme,</li>
            <li>
              Kişisel verilerin işlenme amacını ve amacına uygun kullanılıp
              kullanılmadığını öğrenme,
            </li>
            <li>
              Eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini
              isteme,
            </li>
            <li>KVKK 7. maddede öngörülen şartlar çerçevesinde silinmesini isteme.</li>
          </ul>

          <h2 className="text-xl font-bold tracking-tight">4. Başvuru Yolu</h2>
          <p className="leading-relaxed">
            Haklarınızı kullanmak için taleplerinizi{" "}
            <a href="mailto:kvkk@11hopem.com" className="underline">
              kvkk@11hopem.com
            </a>{" "}
            e-posta adresi üzerinden şirketimize iletebilirsiniz.
          </p>
        </article>
      </main>
    </div>
  );
}
