import Image from "next/image";
import Link from "next/link";
import AiAccessMenu from "@/components/ai/AiAccessMenu";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { copy, localPath, type Locale } from "@/lib/locales";

export default function Nav({ page = "home", locale }: { page?: "home" | "profile"; locale: Locale }) {
  const links = [
    { label: copy(locale, "Solusi", "Solutions", "製品・サービス"), id: "solusi" },
    { label: copy(locale, "Cara kerja", "How it works", "仕組み"), id: "cara-kerja" },
    { label: copy(locale, "Lapangan", "In the field", "現場"), id: "validasi" },
    { label: copy(locale, "Kontak", "Contact", "お問い合わせ"), id: "kontak" },
  ];
  const profilePath = "/company-profile";
  return (
    <header className="site-header border-b border-black/15 bg-white">
      <div className="mx-auto grid h-full max-w-7xl grid-cols-[auto_1fr] grid-rows-[4rem_1fr] items-center gap-x-3 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:grid-rows-1 lg:gap-x-8 lg:px-10">
        <Link href={page === "home" ? "#beranda" : localPath("/", locale)} className="inline-flex h-full items-center justify-self-start">
          <Image src="/logo-horizontal.webp" alt="TOKYO8" width={640} height={360} sizes="(min-width: 1024px) 128px, 100px" className="h-12 w-auto sm:h-14 lg:h-[4.5rem]" />
        </Link>
        <nav aria-label={copy(locale, "Navigasi utama", "Main navigation", "メインナビゲーション")} className="col-span-2 col-start-1 row-start-2 flex min-w-0 items-center justify-between gap-1 text-xs font-medium sm:justify-center sm:gap-6 sm:text-sm lg:col-span-1 lg:col-start-2 lg:row-start-1">
          {links.map(({ label, id }) => (
            <Link key={id} href={page === "home" ? `#${id}` : localPath(`/#${id}`, locale)} className="inline-flex min-h-11 items-center text-center leading-tight underline-offset-4 hover:underline sm:whitespace-nowrap">
              {label}
            </Link>
          ))}
          <Link
            href={localPath(profilePath, locale)}
            aria-current={page === "profile" ? "page" : undefined}
            className="inline-flex min-h-11 max-w-[5.25rem] items-center text-center leading-tight underline-offset-4 hover:underline aria-[current=page]:underline sm:max-w-none sm:whitespace-nowrap"
          >
            {copy(locale, "Profil Perusahaan", "Company profile", "会社概要")}
          </Link>
          <Link href="https://www.tokyo8global.com/en/" className="inline-flex min-h-11 items-center text-center leading-tight underline-offset-4 hover:underline sm:whitespace-nowrap">
            Tokyo8 Global
          </Link>
        </nav>
        <div className="col-start-2 row-start-1 flex items-center gap-2 justify-self-end lg:col-start-3">
          <AiAccessMenu locale={locale} />
          <LanguageSwitcher locale={locale} path={page === "home" ? "/" : profilePath} />
        </div>
      </div>
    </header>
  );
}
