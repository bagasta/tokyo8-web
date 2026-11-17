import { readFileSync } from "node:fs";
import { join } from "node:path";
import { aiDocGroups, getAiDoc } from "@/data/ai-docs";
import { copy, localPath, type Locale } from "@/lib/locales";

export function readAiDoc(slug: string, locale: Locale) {
  const doc = getAiDoc(slug);
  if (!doc) return null;
  const markdownPath = localPath(`/ai/${doc.slug}.md`, locale);
  const markdown = readFileSync(join(process.cwd(), "public", markdownPath), "utf8");
  const lines = markdown.split("\n");
  const title = locale === "id" ? doc.title : lines[0].slice(2);
  const description = locale === "id"
    ? doc.description
    : lines.find((line) => line.startsWith("> "))?.slice(2) ?? title;
  return { ...doc, markdownPath, lines, title, description };
}

export function aiDocsOverview(locale: Locale) {
  return {
    title: copy(locale, "Dokumentasi Produk", "Product Documentation", "製品資料"),
    description: copy(locale,
      "Rujukan TOKYO8 tentang pupuk hayati, biostimulan mikroba, cara aplikasi, dan kemitraan, tersedia dalam HTML dan Markdown.",
      "TOKYO8 resources about biofertilizer, microbial biostimulants, application, and partnerships in HTML and Markdown.",
      "TOKYO8の微生物肥料、バイオスティミュラント、施用方法、提携に関する資料をHTMLとMarkdownでご覧いただけます。"),
  };
}

export function localizedDocGroups(locale: Locale) {
  const titles: Record<string, string> = {
    Produk: copy(locale, "Produk", "Products", "製品"),
    "Cara Kerja": copy(locale, "Cara Kerja", "How it works", "仕組み"),
    Efisiensi: copy(locale, "Efisiensi", "Fertilizer efficiency", "施肥の効率化"),
    Kemitraan: copy(locale, "Kemitraan", "Partnerships", "提携"),
    FAQ: copy(locale, "FAQ", "FAQ", "よくある質問"),
  };
  return aiDocGroups.map((group) => ({
    title: titles[group.category],
    items: group.items.map(({ slug }) => readAiDoc(slug, locale)).filter(doc => doc !== null),
  }));
}
