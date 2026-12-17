import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://11hopem.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "11 Muselum — Türk Hukuku & Tarihsel Belge OCR ve Arşiv Yapay Zekâsı",
    template: "%s | 11 Muselum",
  },
  description:
    "Anayasa, Kanunlar, Yönetmelikler ve Tarihsel/Osmanlıca Arşiv Belgesi transkripsiyonu için profesyonel yapay zekâ asistanı. 11Hopem güvencesiyle.",
  keywords: [
    "11 Muselum",
    "11Muselum",
    "Türk Hukuku",
    "Mevzuat",
    "Yapay Zeka Hukuk",
    "Osmanlıca Belge OCR",
    "Arşiv Transkripsiyon",
    "Dilekçe Hazırlama",
    "Emsal Karar",
    "Hukuk Asistanı",
    "Muselum",
  ],
  authors: [{ name: "11Hopem", url: "https://11hopem.com" }],
  creator: "11Hopem",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" }
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: siteUrl,
    title: "11 Muselum — Hukuk & Arşiv Yapay Zekâ Asistanı",
    description:
      "Mevzuata ve tarihsel belgelere dayalı, profesyonel yapay zekâ platformu.",
    siteName: "11 Muselum",
    images: [{ url: "/og-image.png", width: 512, height: 512, alt: "11 Muselum Logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "11 Muselum — Hukuk & Arşiv Yapay Zekâsı",
    description:
      "Mevzuat ve tarihsel arşiv analizi için yapay zekâ platformu.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "gDRdDHSSNPNIurjTAFlvg4R4-66AzqbBPH0dDWSJ5xc",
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "11 Muselum",
    "alternateName": ["11Muselum", "Muselum"],
    "applicationCategory": "LegalAndArchivalApplication",
    "description": "Mevzuat analizi ve tarihsel Osmanlıca arşiv belgesi transkripsiyon yapay zekâ platformu.",
    "url": "https://11hopem.com",
    "logo": "https://11hopem.com/favicon.svg",
    "image": "https://11hopem.com/og-image.png",
  };

  return (
    <html lang="tr" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="h-full bg-background text-fg antialiased selection:bg-accent selection:text-white">
        {children}
      </body>
    </html>
  );
}
