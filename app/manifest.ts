import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.title,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: siteConfig.brandColors.white,
    theme_color: siteConfig.brandColors.primary,
    lang: siteConfig.lang,
    categories: ["business", "productivity", "agriculture"],
    icons: [
      {
        src: "/icon.svg?v=microbe",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
