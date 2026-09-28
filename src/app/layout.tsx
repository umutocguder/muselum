import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://muselum.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Muselum — Türk Hukuku & Tarihsel Belge OCR ve Arşiv Yapay Zekâsı",
    template: "%s | Muselum",
  },
  description:
    "Anayasa, Kanunlar, Yönetmelikler ve Tarihsel/Osmanlıca Arşiv Belgesi transkripsiyonu için profesyonel yapay zekâ asistanı. 11hopem Software güvencesiyle.",
  keywords: [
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
  authors: [{ name: "11hopem Software Ltd. Şti.", url: "https://11hopem-software.vercel.app" }],
  creator: "11hopem Software",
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
    title: "Muselum — Hukuk & Arşiv Yapay Zekâ Asistanı",
    description:
      "Mevzuata ve tarihsel belgelere dayalı, profesyonel yapay zekâ platformu.",
    siteName: "Muselum",
    images: [{ url: "/og-image.png", width: 512, height: 512, alt: "Muselum Logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muselum — Hukuk & Arşiv Yapay Zekâsı",
    description:
      "Mevzuat ve tarihsel arşiv analizi için yapay zekâ platformu.",
    images: ["/og-image.png"],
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Muselum",
    "applicationCategory": "LegalAndArchivalApplication",
    "description": "Mevzuat analizi ve tarihsel Osmanlıca arşiv belgesi transkripsiyon yapay zekâ platformu.",
    "url": "https://muselum.vercel.app",
    "logo": "https://muselum.vercel.app/favicon.svg",
    "image": "https://muselum.vercel.app/og-image.png",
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
