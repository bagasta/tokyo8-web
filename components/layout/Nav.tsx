"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import AiAccessMenu from "@/components/ai/AiAccessMenu";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { localizedPath, t, type Locale } from "@/lib/i18n";

export default function Nav({ locale = "id", path = "/" }: { locale?: Locale; path?: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header className={
      "fixed top-0 left-0 right-0 z-30 transition-all duration-300 " +
      (scrolled
        ? "bg-earth-50/95 backdrop-blur-xl border-b border-ink/[0.08] shadow-sm shadow-ink/[0.03]"
        : "bg-transparent")
    }>
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-6 lg:px-10">

        <Link href={localizedPath(locale)} className="flex items-center">
          {scrolled ? (
            <Image
              src="/logo-horizontal.svg"
              alt="TOKYO8"
              width={148}
              height={40}
              className=""
              style={{ height: "2.35rem", width: "auto" }}
              priority
            />
	          ) : (
            <Image
              src="/logo-horizontal.svg"
              alt="TOKYO8"
              width={136}
              height={40}
              className="brightness-0 invert"
              style={{ height: "2.15rem", width: "auto" }}
              priority
            />
          )}
        </Link>

        <nav className="hidden items-center gap-7 text-[0.86rem] font-medium md:flex">
          {[
            { label: t(locale, "nav.solutions"), href: localizedPath(locale, "/#solusi") },
            { label: t(locale, "nav.how"), href: localizedPath(locale, "/#cara-kerja") },
            { label: t(locale, "nav.proof"), href: localizedPath(locale, "/#validasi") },
            { label: t(locale, "nav.economy"), href: localizedPath(locale, "/#ekonomi") },
            { label: t(locale, "nav.partnership"), href: localizedPath(locale, "/#kontak") },
            { label: t(locale, "nav.profile"), href: localizedPath(locale, "/company-profile") },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={
                "transition-colors " +
                (scrolled ? "text-ink/60 hover:text-azure-700" : "text-white/72 hover:text-white")
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} path={path} scrolled={scrolled} />
          <AiAccessMenu scrolled={scrolled} />
          <Link
            href={localizedPath(locale, "/#kontak")}
            className={
              "hidden h-10 items-center rounded-md px-5 text-sm font-semibold transition-all lg:inline-flex " +
              (scrolled
                ? "bg-ink text-white hover:bg-azure-800"
                : "bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm hover:bg-white/25")
            }
          >
            {t(locale, "nav.contact")}
          </Link>
        </div>
      </div>
    </header>
  );
}
