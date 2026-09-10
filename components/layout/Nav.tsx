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
        ? "border-b border-ink/[0.08] bg-earth-50/95 shadow-sm shadow-ink/[0.03] backdrop-blur-xl"
        : "border-b border-white/10 bg-ink/25 backdrop-blur-md")
    }>
      <div className="mx-auto flex h-20 w-full max-w-[90rem] items-center px-5 sm:px-6 lg:px-10">

        <Link href={localizedPath(locale)} className="flex shrink-0 items-center">
          {scrolled ? (
            <Image
              src="/logo-horizontal.svg"
              alt="TOKYO8"
              width={136}
              height={40}
              className=""
              style={{ height: "2.1rem", width: "auto" }}
              priority
            />
	          ) : (
            <Image
              src="/logo-horizontal.svg"
              alt="TOKYO8"
              width={128}
              height={40}
              className="brightness-0 invert"
              style={{ height: "2rem", width: "auto" }}
              priority
            />
          )}
        </Link>

        <nav className={
          "ml-auto hidden items-center gap-6 text-[0.84rem] font-medium xl:flex 2xl:gap-7 " +
          (scrolled ? "text-ink/65" : "text-white/75")
        }>
          {[
            { label: t(locale, "nav.solutions"), href: localizedPath(locale, "/#solusi") },
            { label: t(locale, "nav.how"), href: localizedPath(locale, "/#cara-kerja") },
            { label: t(locale, "nav.proof"), href: localizedPath(locale, "/#validasi") },
            { label: t(locale, "nav.economy"), href: localizedPath(locale, "/#ekonomi") },
            { label: t(locale, "nav.partnership"), href: localizedPath(locale, "/#kontak") },
            { label: t(locale, "nav.profile"), href: "/company-profile" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={
                "whitespace-nowrap transition-colors " +
                (scrolled ? "hover:text-azure-800" : "hover:text-white")
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-6 flex shrink-0 items-center gap-5">
          <LanguageSwitcher locale={locale} path={path} scrolled={scrolled} />
          <AiAccessMenu scrolled={scrolled} />
          <Link
            href={localizedPath(locale, "/#kontak")}
            className={
              "hidden items-center text-[0.84rem] font-semibold transition-colors 2xl:inline-flex " +
              (scrolled
                ? "text-ink hover:text-azure-800"
                : "text-white hover:text-azure-200")
            }
          >
            {t(locale, "nav.contact")}
          </Link>
        </div>
      </div>
    </header>
  );
}
