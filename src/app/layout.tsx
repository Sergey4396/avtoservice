import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Manrope, Oswald } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["cyrillic", "latin"],
  variable: "--font-manrope",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["cyrillic", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s — ${site.legalName}`,
  },
  description: site.description,
  applicationName: site.legalName,
  keywords: [
    "автосервис Москва",
    "ремонт автомобилей",
    "компьютерная диагностика",
    "ТО по регламенту",
    "ремонт двигателя",
    "ремонт ходовой",
    "кузовной ремонт",
    "Автозаводская",
  ],
  authors: [{ name: site.legalName }],
  alternates: { canonical: "/" },
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.legalName,
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/images/hero.webp",
        width: 1536,
        height: 864,
        alt: "Ремонтная зона автосервиса «Момент»",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/images/hero.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0c0d0f",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className={`${manrope.variable} ${oswald.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
