import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://muselum.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Muselum - Türk Hukuku & Mevzuat Yapay Zekâ Asistanı",
    template: "%s | Muselum",
  },
  description:
    "Anayasa, Kanunlar, Yönetmelikler ve Türk Mevzuatına dayalı profesyonel yapay zekâ sohbet asistanı. Hukuki sorularınıza hızlı, güvenilir ve sade Türkçe cevaplar.",
  keywords: [
    "Türk Hukuku",
    "Mevzuat",
    "Yapay Zeka Hukuk",
    "Dilekçe Hazırlama",
    "Kanun Arama",
    "Emsal Karar",
    "Hukuk Asistanı",
    "Muselum",
  ],
  authors: [{ name: "Muselum AI Team" }],
  creator: "Muselum",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: siteUrl,
    title: "Muselum - Türk Hukuku Yapay Zekâ Asistanı",
    description:
      "Mevzuata dayalı, sade Türkçe cevaplar sunan profesyonel yapay zekâ asistanı.",
    siteName: "Muselum",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muselum - Türk Hukuku Yapay Zekâ Asistanı",
    description:
      "Anayasa, Kanunlar ve Mevzuat temelli yapay zekâ sohbet uygulaması.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function KokDuzen({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="h-full antialiased" suppressHydrationWarning>
      <body className="h-full bg-background text-fg antialiased selection:bg-accent selection:text-white">
        {children}
      </body>
    </html>
  );
}
