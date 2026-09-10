import Link from "next/link";
import { localeMeta, localizedPath, locales, type Locale } from "@/lib/i18n";

export default function LanguageSwitcher({ locale, path, scrolled }: { locale: Locale; path: string; scrolled: boolean }) {
  return (
    <div className={"inline-flex items-center rounded-md p-1 text-[0.68rem] font-bold " + (scrolled ? "bg-ink/[0.05] text-ink/55" : "bg-white/10 text-white/65 ring-1 ring-white/15")} aria-label="Language selector">
      {locales.map((item) => (
        <Link key={item} href={localizedPath(item, path)} aria-current={item === locale ? "page" : undefined} className={"rounded px-1.5 py-1 transition-colors " + (item === locale ? (scrolled ? "bg-white text-azure-800 shadow-sm" : "bg-white text-ink") : "hover:text-azure-500")}>{localeMeta[item].shortLabel}</Link>
      ))}
    </div>
  );
}
