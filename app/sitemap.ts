import type { MetadataRoute } from "next";
import { aiDocs } from "@/data/ai-docs";
import { absoluteUrl } from "@/lib/seo";
import { localeAlternates, locales, localPath } from "@/lib/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/company-profile", "/ai-ready", ...aiDocs.map(({ slug }) => `/ai/${slug}`)];
  return pages.flatMap((page) => {
    const languages = Object.fromEntries(
      Object.entries(localeAlternates(page)).map(([language, path]) => [language, absoluteUrl(path)]),
    );
    return locales.map((locale) => ({ url: absoluteUrl(localPath(page, locale)), alternates: { languages } }));
  });
}
