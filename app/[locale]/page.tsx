import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePage from "@/components/pages/HomePage";
import { isLocale, localeMeta, locales, localizedPath } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };

const metadataByLocale = {
  en: { title: "TOKYO8 — Japanese Microbial Technology for Sustainable Agriculture", description: "TOKYO8 is a Japanese microbial biofertilizer and biostimulant for healthier soil, efficient nutrient uptake, and resilient agriculture in Indonesia." },
  ja: { title: "TOKYO8 — 持続可能な農業のための日本の微生物技術", description: "TOKYO8は、健やかな土壌、効率的な養分吸収、持続可能な農業を支える日本の微生物技術です。" },
} as const;

export function generateStaticParams() { return locales.filter((locale) => locale !== "id").map((locale) => ({ locale })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "id") return {};
  const copy = metadataByLocale[locale];
  return {
    title: copy.title,
    description: copy.description,
    alternates: { canonical: localizedPath(locale), languages: { id: "/", en: "/en", ja: "/ja", "x-default": "/" } },
    openGraph: { locale: localeMeta[locale].ogLocale, title: copy.title, description: copy.description, url: localizedPath(locale) },
  };
}

export default async function LocalizedHome({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "id") notFound();
  return <HomePage locale={locale} />;
}
