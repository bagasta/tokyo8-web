import { readAiDoc } from "@/lib/ai-content";
import { copy, localPath, type Locale } from "@/lib/locales";
import { absoluteUrl, siteConfig } from "@/lib/seo";

export function generateLlmsTxt(locale: Locale = "id") {
  const t = (id: string, en: string, ja: string) => copy(locale, id, en, ja);
  const reference = (path: string, title: string, description: string) =>
    `- [${title}](${absoluteUrl(localPath(path, locale))}): ${description}`;

  function docReference(slug: string) {
    const doc = readAiDoc(slug, locale);
    if (!doc) throw new Error(`Unregistered TOKYO8 document: ${slug}`);
    return reference(`/ai/${doc.slug}.md`, doc.title, doc.description);
  }

  return [
    `# ${siteConfig.name}`,
    `> ${t(
      "Situs resmi PT Tokyo Delapan Indonesia. TOKYO8 menyediakan pupuk hayati, biostimulan mikroba, dan unit produksi portabel (LCU) untuk pertanian Indonesia.",
      "Official site of PT Tokyo Delapan Indonesia. TOKYO8 provides microbial biofertilizer, biostimulants, and portable production units (LCUs) for Indonesian agriculture.",
      "PT Tokyo Delapan Indonesiaの公式サイトです。TOKYO8はインドネシアの農業向けに微生物肥料、バイオスティミュラント、可搬型生産ユニット（LCU）を提供します。")}`,
    t(
      "TOKYO8 digunakan bersama pemupukan seperti NPK atau urea. Dosis mengikuti jenis tanaman dan kondisi lahan.",
      "Use TOKYO8 alongside fertilizers such as NPK or urea. Application rates depend on the crop and field conditions.",
      "TOKYO8はNPK肥料や尿素などと併用します。使用量は作物と圃場の状況に応じて決めてください。"),
    `## ${t("Produk dan penggunaan", "Products and application", "製品と施用方法")}`,
    [
      docReference("produk/tokyo8"),
      docReference("produk/sertifikasi-jas"),
      docReference("efisiensi/serapan-pupuk"),
      docReference("faq/umum"),
      reference("/#faq", t("FAQ TOKYO8", "TOKYO8 FAQ", "TOKYO8 よくある質問"), t("Dosis, jenis tanaman, pembelian, dan LCU.", "Application rates, crops, purchasing, and LCUs.", "使用量、対象作物、購入方法、LCU。")),
    ].join("\n"),
    `## ${t("Profil, pembelian, dan kemitraan", "Company, purchasing, and partnerships", "会社概要・購入・提携")}`,
    [
      reference("/company-profile", t("Profil PT Tokyo Delapan Indonesia", "PT Tokyo Delapan Indonesia company profile", "PT Tokyo Delapan Indonesia 会社概要"), t("Sejarah, mitra, dan kantor pusat di Jakarta Selatan.", "History, partners, and the South Jakarta office.", "沿革、パートナー、南ジャカルタの本社。")),
      reference("/#pembelian", t("Toko TOKYO8", "TOKYO8 stores", "TOKYO8の取扱店舗"), t("Pembelian satuan di Tokopedia, Shopee, dan TikTok Shop.", "Retail purchases through Tokopedia, Shopee, and TikTok Shop.", "Tokopedia、Shopee、TikTok Shopでの購入。")),
      reference("/#kontak", t("Kontak TOKYO8", "Contact TOKYO8", "TOKYO8へのお問い合わせ"), t("Konsultasi dan kontak tim bisnis.", "Application advice and business inquiries.", "施用相談と法人窓口。")),
      docReference("kemitraan/lcu"),
      docReference("kemitraan/b2b"),
    ].join("\n"),
    "## Optional",
    [
      reference("/", "TOKYO8", t("Ikhtisar produk dan dokumentasi lapangan.", "Products and field documentation.", "製品概要と農業現場の写真。")),
      reference("/ai-ready", t("Dokumentasi produk", "Product documentation", "製品資料"), t("Indeks HTML dan Markdown.", "HTML and Markdown index.", "HTMLとMarkdownの索引。")),
      docReference("produk/kandungan-mikroba"),
      docReference("cara-kerja/tanah-hidup"),
      docReference("cara-kerja/perisai-akar"),
    ].join("\n"),
  ].join("\n\n") + "\n";
}
