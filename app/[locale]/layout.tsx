import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { siteConfig } from "@/lib/seo";
import { locales } from "@/lib/locales";
import { routeLocale, type LocaleParams } from "@/lib/route-locale";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Agriculture biotechnology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: { url: "/icon.svg?v=microbe", type: "image/svg+xml", sizes: "any" },
    apple: { url: "/logo-square.webp", type: "image/webp", sizes: "640x640" },
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: LocaleParams & Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await routeLocale(params);
  return (
    <html lang={locale} className={inter.variable}>
      <body className="min-h-screen bg-white font-sans text-black">{children}</body>
    </html>
  );
}
