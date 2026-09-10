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
      <div className="mx-auto grid h-20 w-full max-w-[90rem] grid-cols-[auto_1fr_auto] items-center gap-5 px-5 sm:px-6 lg:px-10">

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
          "hidden min-w-0 justify-self-center rounded-xl border p-1 text-[0.82rem] font-semibold xl:flex " +
          (scrolled ? "border-ink/[0.08] bg-ink/[0.035] text-ink/65" : "border-white/15 bg-white/[0.08] text-white/80")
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
                "whitespace-nowrap rounded-lg px-2.5 py-2 transition-colors 2xl:px-3.5 " +
                (scrolled ? "hover:bg-white hover:text-azure-800" : "hover:bg-white/10 hover:text-white")
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 justify-self-end">
          <div className={"flex items-center rounded-xl border p-1 " + (scrolled ? "border-ink/[0.08] bg-ink/[0.035]" : "border-white/15 bg-white/[0.08]")}>
            <LanguageSwitcher locale={locale} path={path} scrolled={scrolled} />
            <span className={"mx-1 h-5 w-px " + (scrolled ? "bg-ink/10" : "bg-white/15")} />
            <AiAccessMenu scrolled={scrolled} />
          </div>
          <Link
            href={localizedPath(locale, "/#kontak")}
            className={
              "hidden h-10 items-center rounded-xl px-4 text-[0.84rem] font-semibold transition-all 2xl:inline-flex " +
              (scrolled
                ? "bg-ink text-white hover:bg-azure-800"
                : "bg-white text-ink shadow-lg shadow-ink/15 hover:bg-azure-100")
            }
          >
            {t(locale, "nav.contact")}
          </Link>
        </div>
      </div>
    </header>
  );
}
