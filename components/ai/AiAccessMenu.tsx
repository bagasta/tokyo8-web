"use client";

import { useEffect, useRef, useState } from "react";
import { copy, localPath, type Locale } from "@/lib/locales";

export default function AiAccessMenu({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [pageUrl, setPageUrl] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const copyPage = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopyStatus(copy(locale, "Tautan disalin.", "Link copied.", "リンクをコピーしました。"));
    } catch {
      setCopyStatus(copy(locale, "Penyalinan gagal. Salin URL dari bilah alamat.", "Could not copy. Copy the URL from the address bar.", "コピーできませんでした。アドレスバーからURLをコピーしてください。"));
    }
  };

  const prompt = encodeURIComponent(`${copy(locale, "Ringkas halaman TOKYO8 ini untuk petani atau mitra bisnis:", "Summarize this TOKYO8 page for growers or potential business partners:", "TOKYO8のこのページを農業従事者や事業パートナー向けに要約してください。")} ${pageUrl}`);
  const links = [
    { label: copy(locale, "Indeks dokumentasi (llms.txt)", "Documentation index (llms.txt)", "資料索引（llms.txt）"), href: localPath("/llms.txt", locale) },
    { label: copy(locale, "Buka di ChatGPT", "Open in ChatGPT", "ChatGPTで開く"), href: `https://chatgpt.com/?q=${prompt}` },
    { label: copy(locale, "Buka di Perplexity", "Open in Perplexity", "Perplexityで開く"), href: `https://www.perplexity.ai/search?q=${prompt}` },
  ];

  return (
    <div ref={menuRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="akses-ai"
        onClick={() => {
          setPageUrl(window.location.href.split("#")[0]);
          setCopyStatus("");
          setOpen(!open);
        }}
        className="inline-flex min-h-11 items-center gap-1 whitespace-nowrap text-xs font-medium underline-offset-4 hover:underline aria-expanded:underline sm:text-sm"
      >
        {copy(locale, "Panduan AI", "AI guide", "AIガイド")}
        <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 shrink-0" fill="none" stroke="currentColor">
          <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
        </svg>
      </button>
      <div id="akses-ai" hidden={!open} className="absolute right-0 top-full mt-2 w-[min(18rem,calc(100vw-3rem))] border border-black/20 bg-white p-2 text-sm shadow-sm">
        <button type="button" onClick={copyPage} className="min-h-11 w-full px-3 text-left font-semibold hover:bg-tokyo hover:underline">
          {copy(locale, "Salin tautan halaman", "Copy page link", "ページのリンクをコピー")}
        </button>
        <p role="status" className={copyStatus ? "px-3 pb-2" : "sr-only"}>{copyStatus}</p>
        {links.map((link) => (
          <a key={link.href} href={link.href} className="flex min-h-11 items-center px-3 hover:bg-tokyo hover:underline">
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}
