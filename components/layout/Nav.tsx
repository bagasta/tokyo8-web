"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import AiAccessMenu from "@/components/ai/AiAccessMenu";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { Menu, X } from "@/components/ui/icons";
import { localizedPath, t, type Locale } from "@/lib/i18n";

export default function Nav({ locale = "id", path = "/" }: { locale?: Locale; path?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { label: t(locale, "nav.solutions"), href: localizedPath(locale, "/#solusi") },
    { label: t(locale, "nav.how"), href: localizedPath(locale, "/#cara-kerja") },
    { label: t(locale, "nav.proof"), href: localizedPath(locale, "/#validasi") },
    { label: t(locale, "nav.economy"), href: localizedPath(locale, "/#ekonomi") },
    { label: t(locale, "nav.partnership"), href: localizedPath(locale, "/#kontak") },
    { label: t(locale, "nav.profile"), href: localizedPath(locale, "/company-profile") },
  ];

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
              width={184}
              height={80}
              className=""
              style={{ height: "4rem", width: "auto" }}
              priority
            />
	          ) : (
            <Image
              src="/logo-horizontal.svg"
              alt="TOKYO8"
              width={184}
              height={80}
              className="brightness-0 invert"
              style={{ height: "4rem", width: "auto" }}
              priority
            />
          )}
        </Link>

        <nav className={
          "ml-auto hidden items-center gap-6 text-[0.84rem] font-medium xl:flex 2xl:gap-7 " +
          (scrolled ? "text-ink/65" : "text-white/75")
        }>
          {navItems.map((item) => (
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

        <div className="ml-6 hidden shrink-0 items-center gap-5 xl:flex">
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

        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileMenuOpen((open) => !open)}
          className={
            "ml-auto inline-flex h-11 w-11 items-center justify-center transition-colors xl:hidden " +
            (scrolled ? "text-ink hover:text-azure-800" : "text-white hover:text-azure-200")
          }
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={23} />}
        </button>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-navigation"
          className={
            "max-h-[calc(100vh-5rem)] overflow-y-auto border-t xl:hidden " +
            (scrolled ? "border-ink/[0.08] bg-earth-50/98 text-ink" : "border-white/10 bg-ink/[0.98] text-white")
          }
        >
          <div className="mx-auto w-full max-w-[90rem] px-5 pb-6 pt-2 sm:px-6">
            <nav aria-label="Mobile navigation">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={
                    "flex min-h-12 items-center border-b text-[0.97rem] font-medium transition-colors " +
                    (scrolled
                      ? "border-ink/[0.08] text-ink/75 hover:text-azure-800"
                      : "border-white/10 text-white/80 hover:text-white")
                  }
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className={"mt-4 flex flex-col gap-1 border-b pb-4 " + (scrolled ? "border-ink/[0.08]" : "border-white/10")}>
              <div className="flex min-h-12 items-center justify-between">
                <span className={"text-[0.72rem] font-semibold uppercase tracking-[0.12em] " + (scrolled ? "text-ink/45" : "text-white/45")}>{t(locale, "nav.language")}</span>
                <LanguageSwitcher locale={locale} path={path} scrolled={scrolled} showLabel />
              </div>
              <div className="flex min-h-12 items-center justify-between">
                <span className={"text-[0.72rem] font-semibold uppercase tracking-[0.12em] " + (scrolled ? "text-ink/45" : "text-white/45")}>{t(locale, "nav.information")}</span>
                <AiAccessMenu scrolled={scrolled} showLabel />
              </div>
            </div>

            <Link
              href={localizedPath(locale, "/#kontak")}
              onClick={() => setMobileMenuOpen(false)}
              className={
                "mt-4 inline-flex min-h-11 items-center text-[0.95rem] font-semibold transition-colors " +
                (scrolled ? "text-azure-800 hover:text-azure-600" : "text-azure-200 hover:text-white")
              }
            >
              {t(locale, "nav.contact")}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
