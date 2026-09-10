import type { MetadataRoute } from "next";
import { aiDocs } from "@/data/ai-docs";
import { absoluteUrl } from "@/lib/seo";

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

  return [...staticRoutes, ...aiRoutes];
}
