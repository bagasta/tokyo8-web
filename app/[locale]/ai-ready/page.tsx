import Link from "next/link";
import type { Metadata } from "next";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { aiDocsOverview, localizedDocGroups } from "@/lib/ai-content";
import { copy, localeAlternates, localPath } from "@/lib/locales";
import { routeLocale, type LocaleParams } from "@/lib/route-locale";
import { shareMetadata } from "@/lib/seo";

const docsPath = "/ai-ready";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await routeLocale(params);
  const { title, description } = aiDocsOverview(locale);
  const path = localPath(docsPath, locale);
  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: localeAlternates(docsPath),
      types: { "text/plain": localPath("/llms.txt", locale) },
    },
    ...shareMetadata(path, `${title} | TOKYO8`, description, locale),
  };
}

export default async function AIReadyPage({ params }: LocaleParams) {
  const locale = await routeLocale(params);

  return (
    <main className="min-h-screen bg-white">
      <header className="bg-tokyo">
        <div className="mx-auto max-w-4xl px-6 py-10">
          <div className="mb-5 flex items-center justify-between gap-4">
            <Link href={localPath("/", locale)} className="inline-flex min-h-11 items-center text-sm hover:underline">
              {copy(locale, "← Kembali ke TOKYO8", "← Back to TOKYO8", "← TOKYO8トップへ")}
            </Link>
            <LanguageSwitcher locale={locale} path={docsPath} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {copy(locale, "Dokumentasi produk TOKYO8", "TOKYO8 product documentation", "TOKYO8の製品資料")}
          </h1>
          <p className="mt-4 max-w-2xl leading-7">{aiDocsOverview(locale).description}</p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl space-y-8 px-6 py-10">
        {localizedDocGroups(locale).map((group) => (
          <section key={group.title}>
            <h2 className="mb-3 text-lg font-semibold">{group.title}</h2>
            <ul className="divide-y divide-black/15 border-y border-black/15">
              {group.items.map((item) => (
                <li key={item.slug}>
                  <Link href={localPath(`/ai/${item.slug}`, locale)} className="block py-3 hover:underline">
                    <span className="block font-semibold">{item.title}</span>
                    <span className="mt-1 block text-sm leading-6">{item.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <a href={localPath("/llms.txt", locale)} className="inline-flex min-h-11 items-center underline underline-offset-4">
          {copy(locale, "Indeks dokumentasi (llms.txt)", "Documentation index (llms.txt)", "資料索引（llms.txt）")}
        </a>
      </div>
    </main>
  );
}
