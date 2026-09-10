import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompanyProfileContent } from "@/app/company-profile/page";
import { isLocale, localeMeta, locales, localizedPath } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };

const metadataByLocale = {
  en: {
    title: "Company Profile",
    description: "Profile of PT Tokyo Delapan Indonesia, a provider of Japanese microbial technology for biological agriculture.",
  },
  ja: {
    title: "会社概要",
    description: "日本の微生物技術による生物農業ソリューションを提供するPT Tokyo Delapan Indonesiaの会社概要です。",
  },
} as const;

export function generateStaticParams() {
  return locales.filter((locale) => locale !== "id").map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "id") return {};

  const copy = metadataByLocale[locale];
  const path = localizedPath(locale, "/company-profile");

  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: path,
      languages: {
        id: "/company-profile",
        en: "/en/company-profile",
        ja: "/ja/company-profile",
        "x-default": "/company-profile",
      },
    },
    openGraph: {
      locale: localeMeta[locale].ogLocale,
      title: copy.title,
      description: copy.description,
      url: path,
    },
  };
}

export default async function LocalizedCompanyProfile({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "id") notFound();

  return <CompanyProfileContent locale={locale} />;
}
