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

export default function Home() {
  return (
    <main className="min-h-screen">
      <StructuredData data={[jsonLd.organization, jsonLd.website, jsonLd.product]} />
      <Nav />
      <Hero />
      <Solutions />
      <HowItWorks />
      <FieldProof />
      <DocsGallery />
      <Economics />
      <ContactSection />
      <Footer />
    </main>
  );
}
