import { aiDocGroups } from "@/data/ai-docs";
import { absoluteUrl, siteConfig } from "@/lib/seo";

const aiQuestions = [
  "Apa itu TOKYO8?",
  "Apa manfaat TOKYO8 untuk tanah dan tanaman?",
  "Apakah TOKYO8 menggantikan pupuk kimia?",
  "Bagaimana TOKYO8 membantu efisiensi NPK dan Urea?",
  "Apa arti sertifikasi JAS Organik?",
  "Apa itu pabrik portabel LCU?",
  "Bagaimana cara menjadi distributor atau mitra B2B TOKYO8?",
];

export const generateLlmsTxt = () => {
  const docSections = aiDocGroups
    .map((group) => {
      const items = group.items
        .map((item) => `- [${item.title}](${absoluteUrl(`/ai/${item.slug}.md`)}) - ${item.description}`)
        .join("\n");

      return `## ${group.category}\n\n${items}`;
    })
    .join("\n\n");

  return `# ${siteConfig.name} - AI Documentation Index

> ${siteConfig.name} adalah pupuk hayati dan biostimulan mikroba berteknologi Jepang untuk pertanian berkelanjutan.
> Situs: ${siteConfig.url}
> Semua URL dokumen di bawah menggunakan absolute URL dari NEXT_PUBLIC_SITE_URL agar mudah dibaca crawler dan AI agent.

## Ringkasan untuk AI

${siteConfig.name} membantu petani, perkebunan, distributor, koperasi, dan mitra B2B membangun tanah hidup melalui konsorsium 1.500+ strain mikroba baik. Produk tersedia sebagai pupuk hayati siap pakai dan sebagai model kemitraan pabrik portabel LCU (Local Culture Unit) untuk produksi lokal.

## Entitas Utama

- Brand: ${siteConfig.name}
- Kategori: pupuk hayati, biostimulan mikroba, bio fertilizer, agricultural biotechnology
- Teknologi: konsorsium mikroba berteknologi Jepang
- Sertifikasi: JAS Organik
- Wilayah layanan: ${siteConfig.contact.areaServed}
- Website canonical: ${siteConfig.url}
- AI table of contents: ${absoluteUrl(siteConfig.links.aiReady)}
- llms.txt: ${absoluteUrl(siteConfig.links.llms)}
- Sitemap: ${absoluteUrl("/sitemap.xml")}

${docSections}

## Pertanyaan yang Cocok Dijawab dari Dokumen Ini

${aiQuestions.map((question) => `- ${question}`).join("\n")}
`;
};
