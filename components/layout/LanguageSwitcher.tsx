"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevDown } from "@/components/ui/icons";
import { localeMeta, localizedPath, locales, type Locale } from "@/lib/i18n";

const flags: Record<Locale, string> = { id: "🇮🇩", en: "🇬🇧", ja: "🇯🇵" };

export default function LanguageSwitcher({ locale, path, scrolled, showLabel = false }: { locale: Locale; path: string; scrolled: boolean; showLabel?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (event: MouseEvent) => { if (!ref.current?.contains(event.target as Node)) setOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", escape); };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label="Choose language" className={"inline-flex min-h-11 items-center gap-1.5 text-[0.78rem] font-semibold transition-colors " + (scrolled ? "text-ink/65 hover:text-azure-800" : "text-white/80 hover:text-white")}>
        <span aria-hidden className="text-[1rem] leading-none">{flags[locale]}</span>
        <span className={showLabel ? "" : "hidden 2xl:inline"}>{localeMeta[locale].label}</span>
        <ChevDown size={14} className={"transition-transform " + (open ? "rotate-180" : "")} />
      </button>
      {open ? <div className="absolute right-0 top-[calc(100%+1rem)] w-40 overflow-hidden rounded-lg border border-ink/10 bg-white p-1.5 text-ink shadow-xl shadow-ink/15">
        {locales.map((item) => (
          <Link key={item} href={localizedPath(item, path)} onClick={() => setOpen(false)} aria-current={item === locale ? "page" : undefined} className={"flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors " + (item === locale ? "bg-azure-50 font-semibold text-azure-800" : "text-ink/65 hover:bg-earth-100 hover:text-ink")}>
            <span aria-hidden className="text-base leading-none">{flags[item]}</span><span>{localeMeta[item].label}</span>
          </Link>
        ))}
      </div> : null}
    </div>
  );
}
