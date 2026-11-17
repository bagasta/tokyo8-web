import type { NextConfig } from "next";
import { aiDocs } from "./data/ai-docs";
import { absoluteUrl } from "./lib/seo";
import { locales, localPath } from "./lib/locales";

const pages = ["/", "/company-profile", "/ai-ready", ...aiDocs.map(({ slug }) => `/ai/${slug}`)];
const oldImagePaths = [
  "/favicon.ico",
  "/logo-horizontal.svg",
  "/logo-square.svg",
  "/docs/nuang-mikroba.jpg",
  "/docs/padi.jpg",
  "/docs/walking.jpg",
  "/docs/pegang-padi.png",
  "/docs/pegang-kol.png",
];

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      ...[...pages, "/llms.txt"].map((path) => ({
        source: path === "/" ? "/id" : `/id${path}`,
        destination: path,
        permanent: true,
      })),
      ...oldImagePaths.map((source) => ({
        source,
        destination: source.slice(0, source.lastIndexOf(".")) + ".webp",
        permanent: true,
      })),
    ];
  },
  async rewrites() {
    return pages.map((path) => ({
      source: path,
      destination: path === "/" ? "/id" : `/id${path}`,
    }));
  },
  async headers() {
    return locales.flatMap((locale) => aiDocs.map(({ slug }) => ({
      source: localPath(`/ai/${slug}.md`, locale),
      headers: [{ key: "Link", value: `<${absoluteUrl(localPath(`/ai/${slug}`, locale))}>; rel="canonical"` }],
    })));
  },
};

export default nextConfig;
