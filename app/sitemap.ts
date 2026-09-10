import type { MetadataRoute } from "next";
import { aiDocs } from "@/data/ai-docs";
import { absoluteUrl } from "@/lib/seo";
import { locales, localizedPath } from "@/lib/i18n";

export const dynamic = "force-static";

const now = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/ai-ready"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/company-profile"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          id: absoluteUrl("/company-profile"),
          en: absoluteUrl("/en/company-profile"),
          ja: absoluteUrl("/ja/company-profile"),
          "x-default": absoluteUrl("/company-profile"),
        },
      },
    },
    {
      url: absoluteUrl("/llms.txt"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const aiRoutes: MetadataRoute.Sitemap = aiDocs.flatMap((doc) => [
    {
      url: absoluteUrl(`/ai/${doc.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    },
    {
      url: absoluteUrl(`/ai/${doc.slug}.md`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.55,
    },
  ]);

  const localizedRoutes: MetadataRoute.Sitemap = locales.filter((locale) => locale !== "id").map((locale) => ({
    url: absoluteUrl(localizedPath(locale)),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
    alternates: { languages: { id: absoluteUrl("/"), en: absoluteUrl("/en"), ja: absoluteUrl("/ja"), "x-default": absoluteUrl("/") } },
  }));

  const localizedCompanyProfiles: MetadataRoute.Sitemap = locales.filter((locale) => locale !== "id").map((locale) => ({
    url: absoluteUrl(localizedPath(locale, "/company-profile")),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
    alternates: {
      languages: {
        id: absoluteUrl("/company-profile"),
        en: absoluteUrl("/en/company-profile"),
        ja: absoluteUrl("/ja/company-profile"),
        "x-default": absoluteUrl("/company-profile"),
      },
    },
  }));

  return [...staticRoutes, ...localizedRoutes, ...localizedCompanyProfiles, ...aiRoutes];
}
