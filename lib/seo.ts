import type { Metadata } from "next";
import { copy, type Locale } from "./locales";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://tokyo8.id").replace(/\/+$/, "");

export const siteConfig = {
  name: "TOKYO8",
  legalName: "PT Tokyo Delapan Indonesia",
  url: siteUrl,
  locale: "id_ID",
  lang: "id",
  title: "TOKYO8 | Pupuk Hayati & Biostimulan Mikroba",
  description:
    "Kenali pupuk hayati dan biostimulan mikroba TOKYO8 berteknologi Jepang. Lihat cara pakai bersama NPK atau urea, pilihan pembelian, dan pabrik portabel.",
  brandColors: {
    primary: "#1BD0FA",
    secondary: "#14889D",
    white: "#FFFFFF",
  },
  links: {
    llms: "/llms.txt",
    aiReady: "/ai-ready",
    ogImage: "/docs/nuang-mikroba.webp",
    logo: "/logo-square.webp",
  },
  contact: {
    areaServed: "Indonesia",
  },
} as const;

export const absoluteUrl = (path = "/") => {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, siteConfig.url).toString();
};

export function homeMetadata(locale: Locale) {
  return {
    title: copy(locale, siteConfig.title, "TOKYO8 | Microbial Biofertilizer & Biostimulant", "TOKYO8 | 微生物肥料・バイオスティミュラント"),
    description: copy(locale, siteConfig.description,
      "Explore TOKYO8 microbial biofertilizer and biostimulant, how to use it with NPK or urea, where to buy it, and portable production options.",
      "TOKYO8の微生物肥料・バイオスティミュラント、NPK肥料や尿素との併用、購入方法、可搬型生産ユニットをご紹介します。"),
  };
}

export function shareMetadata(path: string, title: string, description: string, locale: Locale = "id") {
  const image = {
    url: absoluteUrl(siteConfig.links.ogImage),
    width: 2400,
    height: 1800,
    alt: copy(locale, "Penuangan larutan mikroba TOKYO8 di lapangan", "Pouring the TOKYO8 microbial solution in the field", "現場でTOKYO8の微生物液を注ぐ様子"),
  };

  return {
    openGraph: {
      type: "website",
      locale: { id: "id_ID", en: "en_US", ja: "ja_JP" }[locale],
      siteName: siteConfig.name,
      url: absoluteUrl(path),
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  } satisfies Pick<Metadata, "openGraph" | "twitter">;
}

const organizationId = absoluteUrl("/#organization");
const websiteId = absoluteUrl("/#website");

export const jsonLd = {
  organization: {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.links.logo),
    description: siteConfig.description,
    areaServed: siteConfig.contact.areaServed,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Alamanda Tower, Lantai 2, Cilandak",
      addressLocality: "Jakarta Selatan",
      addressCountry: "ID",
    },
    email: "tokyodelapan@gmail.com",
  },
  website: {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: siteConfig.lang,
    description: siteConfig.description,
    publisher: { "@id": organizationId },
  },
  product: {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": absoluteUrl("/#product"),
    url: absoluteUrl("/"),
    name: "TOKYO8 Pupuk Hayati",
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    category: "Pupuk hayati dan biostimulan mikroba",
    description: siteConfig.description,
    image: absoluteUrl(siteConfig.links.ogImage),
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Sertifikasi",
        value: "JAS Organik",
      },
      {
        "@type": "PropertyValue",
        name: "Teknologi",
        value: "Teknologi mikroba Jepang",
      },
    ],
  },
} as const;
