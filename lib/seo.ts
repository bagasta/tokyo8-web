const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://tokyo8.id").replace(/\/+$/, "");

export const siteConfig = {
  name: "TOKYO8",
  legalName: "TOKYO8",
  url: siteUrl,
  locale: "id_ID",
  lang: "id",
  title: "TOKYO8 — Pupuk Hayati & Biostimulan Mikroba Berteknologi Jepang",
  description:
    "TOKYO8 adalah pupuk hayati dan biostimulan mikroba berteknologi Jepang dengan 1.500+ strain mikroba baik, sertifikasi JAS Organik, dan solusi pabrik portabel untuk pertanian berkelanjutan.",
  keywords: [
    "TOKYO8",
    "pupuk hayati",
    "biostimulan mikroba",
    "pupuk organik Jepang",
    "JAS Organik",
    "mikroba tanah",
    "tanah hidup",
    "efisiensi pupuk NPK",
    "pabrik pupuk portabel",
    "LCU Local Culture Unit",
    "bio fertilizer Indonesia",
    "agricultural biotechnology",
  ],
  brandColors: {
    primary: "#1BD0FA",
    secondary: "#14889D",
    white: "#FFFFFF",
  },
  links: {
    llms: "/llms.txt",
    aiReady: "/ai-ready",
    ogImage: "/docs/nuang-mikroba.jpg",
    logo: "/logo-horizontal.svg",
  },
  contact: {
    areaServed: "Indonesia",
  },
} as const;

export const absoluteUrl = (path = "/") => {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, siteConfig.url).toString();
};

export const jsonLd = {
  organization: {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    legalName: "PT Tokyo Delapan Indonesia",
    "@id": absoluteUrl("/#organization"),
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.links.logo),
    description: siteConfig.description,
    areaServed: siteConfig.contact.areaServed,
    knowsAbout: siteConfig.keywords,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+62-8222-10000-89",
      contactType: "sales",
      areaServed: "ID",
      availableLanguage: ["Indonesian", "English", "Japanese"],
    },
  },
  website: {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: siteConfig.lang,
    description: siteConfig.description,
  },
  product: {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "TOKYO8 Pupuk Hayati",
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    category: "Bio fertilizer",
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
        name: "Kandungan",
        value: "1.500+ strain mikroba baik",
      },
      {
        "@type": "PropertyValue",
        name: "Teknologi",
        value: "Teknologi mikroba Jepang",
      },
    ],
  },
  faq: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Apa itu TOKYO8?",
        acceptedAnswer: { "@type": "Answer", text: "TOKYO8 adalah pupuk hayati dan biostimulan mikroba berteknologi Jepang yang mendukung kesehatan tanah, akar, dan efisiensi nutrisi." },
      },
      {
        "@type": "Question",
        name: "Apakah TOKYO8 menggantikan pupuk kimia?",
        acceptedAnswer: { "@type": "Answer", text: "Tidak sepenuhnya. TOKYO8 dirancang untuk bersinergi dengan pupuk makro seperti NPK dan urea agar penggunaannya dapat lebih efisien sesuai kondisi lahan." },
      },
      {
        "@type": "Question",
        name: "Untuk siapa TOKYO8 tersedia?",
        acceptedAnswer: { "@type": "Answer", text: "TOKYO8 tersedia untuk petani, kebun, perkebunan, koperasi, distributor, dan mitra B2B di Indonesia." },
      },
    ],
  },
} as const;
