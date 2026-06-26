import Link from "next/link";
import { Metadata } from "next";
import { aiDocGroups } from "@/data/ai-docs";
import { absoluteUrl, siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "AI-Ready Documentation",
  description:
    "Daftar isi dokumen TOKYO8 untuk konsumsi AI, answer engine, crawler, dan mesin pencari generatif. Setiap topik tersedia dalam format Markdown.",
  alternates: {
    canonical: "/ai-ready",
    types: {
      "text/plain": siteConfig.links.llms,
    },
  },
  openGraph: {
    title: "AI-Ready Documentation — TOKYO8",
    description:
      "Indeks dokumen TOKYO8 untuk ChatGPT, Perplexity, Google AI Overviews, dan mesin pencari generatif.",
    url: absoluteUrl("/ai-ready"),
    images: [absoluteUrl(siteConfig.links.ogImage)],
  },
};

export default function AIReadyPage() {
  return (
    <div className="min-h-screen bg-[#fbfaf7]">
      {/* Header */}
      <div className="bg-ink text-white">
        <div className="mx-auto max-w-4xl px-6 py-12">
          <Link href="/" className="inline-flex items-center gap-2 text-white/50 hover:text-azure-300 transition-colors text-sm mb-8">
            ← Kembali ke TOKYO8
          </Link>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[0.75rem] font-bold uppercase tracking-widest text-azure-300 mb-4">
            AI-Ready · llms.txt
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
            Dokumentasi TOKYO8 untuk AI
          </h1>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-white/60 max-w-2xl">
            Setiap topik di bawah tersedia sebagai file <code className="font-mono text-azure-300 bg-white/10 px-1.5 py-0.5 rounded">.md</code> yang
            dapat dibaca langsung oleh ChatGPT, Perplexity, Google AI Overviews, dan mesin pencari generatif lainnya.
            Lihat juga <a href="/llms.txt" className="text-azure-300 underline underline-offset-2 hover:text-azure-200">llms.txt</a> untuk indeks lengkap.
          </p>
        </div>
      </div>

      {/* TOC */}
      <div className="mx-auto max-w-4xl px-6 py-12 space-y-10">
        {aiDocGroups.map((group) => (
          <div key={group.category}>
            <div className="flex items-center gap-3 mb-4">
              <span className={"inline-block h-2 w-2 rounded-full " + group.color} />
              <h2 className="text-[0.75rem] font-bold uppercase tracking-[0.14em] text-ink/40">{group.category}</h2>
            </div>
            <div className="space-y-2">
              {group.items.map((item) => (
                <Link
                  key={item.slug}
                  href={`/ai/${item.slug}`}
                  className="flex items-start gap-4 rounded-2xl bg-white ring-1 ring-ink/[0.06] px-5 py-4 hover:ring-azure-300 hover:shadow-md hover:shadow-azure-500/5 transition-all group"
                >
                  <code className="shrink-0 mt-0.5 font-mono text-[0.7rem] text-ink/30 group-hover:text-azure-500 transition-colors">
                    /ai/{item.slug}.md
                  </code>
                  <div className="flex-1 min-w-0">
                    <div className="text-[0.98rem] font-bold text-ink group-hover:text-azure-700 transition-colors">{item.title}</div>
                    <div className="text-[0.85rem] text-ink/50 mt-0.5">{item.description}</div>
                  </div>
                  <span className="text-ink/20 group-hover:text-azure-400 transition-colors mt-0.5">→</span>
                </Link>
              ))}
            </div>
          </div>
        ))}

        {/* llms.txt note */}
        <div className="rounded-2xl bg-ink/[0.03] ring-1 ring-ink/[0.07] px-6 py-5">
          <p className="text-[0.88rem] text-ink/55 leading-relaxed">
            <span className="font-bold text-ink/70">Untuk AI crawler:</span> Indeks lengkap tersedia di{" "}
            <a href="/llms.txt" className="font-mono text-azure-600 hover:underline">/llms.txt</a>.
            Semua file markdown dapat diakses langsung via URL{" "}
            <code className="font-mono text-[0.8rem] bg-ink/[0.05] px-1.5 py-0.5 rounded">/ai/[kategori]/[topik].md</code>.
          </p>
        </div>
      </div>
    </div>
  );
}
