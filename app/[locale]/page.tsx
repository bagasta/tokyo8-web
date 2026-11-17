import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import PartnerLogos from "@/components/sections/PartnerLogos";
import Solutions from "@/components/sections/Solutions";
import HowItWorks from "@/components/sections/HowItWorks";
import DocsGallery from "@/components/sections/DocsGallery";
import Economics from "@/components/sections/Economics";
import ContactSection from "@/components/sections/ContactSection";
import Faq from "@/components/sections/Faq";
import StructuredData from "@/components/seo/StructuredData";
import { absoluteUrl, homeMetadata, jsonLd, shareMetadata } from "@/lib/seo";
import { copy, localeAlternates, localPath } from "@/lib/locales";
import { routeLocale, type LocaleParams } from "@/lib/route-locale";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await routeLocale(params);
  const { title, description } = homeMetadata(locale);
  const path = localPath("/", locale);
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages: localeAlternates("/"),
      types: {
        "text/plain": localPath("/llms.txt", locale),
        "text/markdown": localPath("/ai/produk/tokyo8.md", locale),
      },
    },
    ...shareMetadata(path, title, description, locale),
  };
}

export default async function Home({ params }: LocaleParams) {
  const locale = await routeLocale(params);
  const { description } = homeMetadata(locale);
  const url = absoluteUrl(localPath("/", locale));
  return (
    <div className="home-page min-h-screen">
      <StructuredData data={[
        { ...jsonLd.organization, description },
        { ...jsonLd.website, description, inLanguage: ["id", "en", "ja"] },
        {
          ...jsonLd.product,
          description,
          url,
          name: copy(locale, "TOKYO8 Pupuk Hayati", "TOKYO8 Biofertilizer", "TOKYO8 微生物肥料"),
          category: copy(locale, "Pupuk hayati dan biostimulan mikroba", "Microbial biofertilizer and biostimulant", "微生物肥料・バイオスティミュラント"),
        },
      ]} />
      <Nav locale={locale} />
      <main>
        <Hero locale={locale} />
        <Solutions locale={locale} />
        <HowItWorks locale={locale} />
        <DocsGallery locale={locale} />
        <Economics locale={locale} />
        <PartnerLogos variant="home" locale={locale} />
        <ContactSection locale={locale} />
        <Faq locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
