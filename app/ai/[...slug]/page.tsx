import { notFound } from "next/navigation";
import { readFileSync, existsSync } from "fs";
import { join } from "path";
import Link from "next/link";
import { Metadata } from "next";
import { aiDocs, getAiDoc } from "@/data/ai-docs";
import { absoluteUrl, siteConfig } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string[] }>;
}

export function generateStaticParams() {
  return aiDocs.map((doc) => ({ slug: doc.slug.split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const slugPath = slug.join("/");
  const doc = getAiDoc(slugPath);

  if (!doc) {
    return {
      title: `${slugPath} — TOKYO8 AI Docs`,
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${doc.title} — AI Docs`,
    description: doc.description,
    alternates: {
      canonical: `/ai/${doc.slug}`,
      types: {
        "text/markdown": `/ai/${doc.slug}.md`,
        "text/plain": siteConfig.links.llms,
      },
    },
    openGraph: {
      title: `${doc.title} — TOKYO8 AI Docs`,
      description: doc.description,
      url: absoluteUrl(`/ai/${doc.slug}`),
      images: [absoluteUrl(siteConfig.links.ogImage)],
    },
  };
}

export default async function AiDocPage({ params }: Props) {
  const { slug } = await params;
  const slugPath = slug.join("/");
  const doc = getAiDoc(slugPath);
  const filePath = join(process.cwd(), "public", "ai", ...slug) + ".md";

  if (!existsSync(filePath)) return notFound();

  const raw = readFileSync(filePath, "utf-8");
  const lines = raw.split("\n");

  return (
    <div className="min-h-screen bg-[#fbfaf7]">
      <div className="bg-ink text-white">
        <div className="mx-auto max-w-3xl px-6 py-10">
          <Link href="/ai-ready" className="inline-flex items-center gap-2 text-white/50 hover:text-azure-300 transition-colors text-sm mb-6">
            ← Daftar Isi AI-Ready
          </Link>
          <code className="block font-mono text-[0.75rem] text-azure-400 mb-2">/ai/{slugPath}.md</code>
          {doc ? <h1 className="text-2xl font-bold text-white">{doc.title}</h1> : null}
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 py-10">
        <div className="prose-custom space-y-2 font-mono-doc text-[0.9rem] leading-relaxed">
          {lines.map((line, i) => {
            if (line.startsWith("# "))
              return <h1 key={i} className="text-2xl font-extrabold text-ink mt-2 mb-3 font-sans">{line.slice(2)}</h1>;
            if (line.startsWith("## "))
              return <h2 key={i} className="text-lg font-bold text-earth-700 mt-6 mb-2 font-sans">{line.slice(3)}</h2>;
            if (line.startsWith("> "))
              return <blockquote key={i} className="border-l-2 border-leaf-400 pl-4 my-3 text-ink/65 italic">{line.slice(2)}</blockquote>;
            if (/^\d+\.\s/.test(line))
              return <p key={i} className="pl-5 text-ink/75">{line}</p>;
            if (line.startsWith("- "))
              return <p key={i} className="pl-5 text-ink/75"><span className="text-leaf-500 mr-1">•</span>{line.slice(2)}</p>;
            if (line.trim() === "")
              return <div key={i} className="h-2" />;
            return <p key={i} className="text-ink/70">{line}</p>;
          })}
        </div>

        <div className="mt-12 pt-6 border-t border-ink/[0.07] flex items-center justify-between">
          <Link href="/ai-ready" className="text-sm text-azure-600 hover:underline">← Kembali ke daftar isi</Link>
          <a href="/llms.txt" className="text-sm text-ink/40 hover:text-azure-600 font-mono">llms.txt</a>
        </div>
      </div>
    </div>
  );
}
