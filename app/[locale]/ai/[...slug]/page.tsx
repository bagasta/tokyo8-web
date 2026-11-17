import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { aiDocs } from "@/data/ai-docs";
import { readAiDoc } from "@/lib/ai-content";
import { copy, localeAlternates, localPath } from "@/lib/locales";
import { routeLocale } from "@/lib/route-locale";
import { shareMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string[] }> };

export function generateStaticParams() {
  return aiDocs.map(({ slug }) => ({ slug: slug.split("/") }));
}

async function pageData(params: Props["params"]) {
  const locale = await routeLocale(params);
  const { slug } = await params;
  const doc = readAiDoc(slug.join("/"), locale);
  if (!doc) notFound();
  return { locale, doc, path: `/ai/${doc.slug}` };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, doc, path } = await pageData(params);
  const canonical = localPath(path, locale);
  return {
    title: doc.title,
    description: doc.description,
    alternates: {
      canonical,
      languages: localeAlternates(path),
      types: {
        "text/markdown": doc.markdownPath,
        "text/plain": localPath("/llms.txt", locale),
      },
    },
    ...shareMetadata(canonical, `${doc.title} | TOKYO8`, doc.description, locale),
  };
}

export default async function AiDocPage({ params }: Props) {
  const { locale, doc, path } = await pageData(params);
  const docsIndex = localPath("/ai-ready", locale);

  return (
    <main className="min-h-screen bg-white">
      <header className="bg-tokyo">
        <div className="mx-auto max-w-3xl px-6 py-10">
          <div className="mb-4 flex items-center justify-between gap-4">
            <Link href={docsIndex} className="inline-flex min-h-11 items-center text-sm hover:underline">
              {copy(locale, "← Dokumentasi produk", "← Product documentation", "← 製品資料へ")}
            </Link>
            <LanguageSwitcher locale={locale} path={path} />
          </div>
          <h1 className="text-2xl font-bold">{doc.title}</h1>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-10">
        <article className="space-y-2 leading-relaxed">
          {doc.lines.map((line, i) => {
            if (line.startsWith("# ")) return null;
            if (line.startsWith("## ")) return <h2 key={i} className="mb-2 mt-6 text-lg font-bold">{line.slice(3)}</h2>;
            if (line.startsWith("> ")) return <blockquote key={i} className="my-3 border-l-2 border-tokyo pl-4 italic">{line.slice(2)}</blockquote>;
            if (/^\d+\.\s/.test(line)) return <p key={i} className="pl-5">{line}</p>;
            if (line.startsWith("- ")) return <p key={i} className="pl-5">• {line.slice(2)}</p>;
            if (!line.trim()) return null;
            return <p key={i}>{line}</p>;
          })}
        </article>

        {doc.slug === "produk/tokyo8" && (
          <div className="mt-8 flex flex-wrap gap-x-6 border-t border-black/15 pt-4 text-sm">
            <Link href={localPath("/#pembelian", locale)} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              {copy(locale, "Beli TOKYO8 satuan", "Buy TOKYO8", "TOKYO8を購入")}
            </Link>
            <Link href={localPath("/#faq", locale)} className="inline-flex min-h-11 items-center underline underline-offset-4">
              {copy(locale, "FAQ penggunaan dan dosis", "Application and dosage FAQ", "施用方法と使用量のFAQ")}
            </Link>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-x-6 border-t border-tokyo pt-3 text-sm">
          <a href={doc.markdownPath} className="inline-flex min-h-11 items-center underline underline-offset-4">
            {copy(locale, "Buka versi Markdown", "View Markdown", "Markdown版を開く")}
          </a>
          <a href={localPath("/llms.txt", locale)} className="inline-flex min-h-11 items-center underline underline-offset-4">llms.txt</a>
        </div>
      </div>
    </main>
  );
}
