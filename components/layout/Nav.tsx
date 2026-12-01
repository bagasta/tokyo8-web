"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AiAccessMenu from "@/components/ai/AiAccessMenu";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { copy, localPath, type Locale } from "@/lib/locales";

export default function Nav({ page = "home", locale }: { page?: "home" | "profile"; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);
  const links = [
    { label: copy(locale, "Solusi", "Solutions", "製品・サービス"), id: "solusi" },
    { label: copy(locale, "Cara kerja", "How it works", "仕組み"), id: "cara-kerja" },
    { label: copy(locale, "Lapangan", "In the field", "現場"), id: "validasi" },
    { label: copy(locale, "Kontak", "Contact", "お問い合わせ"), id: "kontak" },
  ];
  const profilePath = "/company-profile";
  return (
    <header ref={headerRef} className="site-header border-b border-black/15 bg-white">
      <div className="mx-auto grid h-full max-w-7xl grid-cols-[1fr_auto] items-center gap-x-3 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-8 lg:px-10">
        <Link href={page === "home" ? "#beranda" : localPath("/", locale)} className="inline-flex h-full items-center justify-self-start">
          <Image src="/logo-horizontal.webp" alt="TOKYO8" width={640} height={360} sizes="(min-width: 1024px) 128px, 100px" className="h-12 w-auto sm:h-14 lg:h-[4.5rem]" />
        </Link>
        <button ref={toggleRef} type="button" aria-expanded={open} aria-controls="site-navigation" aria-label={open ? copy(locale, "Tutup menu", "Close menu", "メニューを閉じる") : copy(locale, "Buka menu", "Open menu", "メニューを開く")} onClick={() => setOpen(!open)} className="inline-flex size-11 items-center justify-center justify-self-end rounded-md hover:bg-black/5 lg:hidden">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="size-6">
            <path d={open ? "M6 6l12 12M6 18 18 6" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
        <div id="site-navigation" className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full border-b border-black/15 bg-white px-4 pb-4 shadow-lg sm:px-6 lg:contents`}>
        <nav onClick={(event) => { if (event.target instanceof Element && event.target.closest("a")) setOpen(false); }} aria-label={copy(locale, "Navigasi utama", "Main navigation", "メインナビゲーション")} className="flex min-w-0 flex-col gap-1 py-3 text-sm font-medium lg:col-start-2 lg:row-start-1 lg:flex-row lg:items-center lg:gap-6 lg:py-0">
          {links.map(({ label, id }) => (
            <Link key={id} href={page === "home" ? `#${id}` : localPath(`/#${id}`, locale)} className="inline-flex min-h-11 items-center rounded-md px-3 leading-tight underline-offset-4 hover:bg-black/5 hover:underline lg:px-0 lg:text-center lg:whitespace-nowrap">
              {label}
            </Link>
          ))}
          <Link
            href={localPath(profilePath, locale)}
            aria-current={page === "profile" ? "page" : undefined}
            className="inline-flex min-h-11 items-center rounded-md px-3 leading-tight underline-offset-4 hover:bg-black/5 hover:underline aria-[current=page]:underline lg:px-0 lg:text-center lg:whitespace-nowrap"
          >
            {copy(locale, "Profil Perusahaan", "Company profile", "会社概要")}
          </Link>
          <Link href="https://www.tokyo8global.com/en/" className="inline-flex min-h-11 items-center rounded-md px-3 leading-tight underline-offset-4 hover:bg-black/5 hover:underline lg:px-0 lg:text-center lg:whitespace-nowrap">
            Tokyo8 Global
          </Link>
        </nav>
        <div className="flex items-center justify-end gap-4 border-t border-black/10 px-3 pt-3 lg:col-start-3 lg:row-start-1 lg:justify-self-end lg:gap-2 lg:border-0 lg:p-0">
          <AiAccessMenu locale={locale} />
          <LanguageSwitcher locale={locale} path={page === "home" ? "/" : profilePath} />
        </div>
        </div>
      </div>
    </header>
  );
}
