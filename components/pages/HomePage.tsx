import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Solutions from "@/components/sections/Solutions";
import HowItWorks from "@/components/sections/HowItWorks";
import FieldProof from "@/components/sections/FieldProof";
import DocsGallery from "@/components/sections/DocsGallery";
import Economics from "@/components/sections/Economics";
import ContactSection from "@/components/sections/ContactSection";
import StructuredData from "@/components/seo/StructuredData";
import { jsonLd } from "@/lib/seo";
import type { Locale } from "@/lib/i18n";

export default function HomePage({ locale }: { locale: Locale }) {
  return <main lang={locale} className="min-h-screen"><StructuredData data={[jsonLd.organization, jsonLd.website, jsonLd.product, jsonLd.faq]} /><Nav locale={locale} path="/" /><Hero locale={locale} /><Solutions locale={locale} /><HowItWorks locale={locale} /><FieldProof locale={locale} /><DocsGallery locale={locale} /><Economics locale={locale} /><ContactSection locale={locale} /><Footer locale={locale} /></main>;
}
