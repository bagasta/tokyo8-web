import Link from "next/link";
import { localeMeta, localizedPath, locales, type Locale } from "@/lib/i18n";

export default function LanguageSwitcher({ locale, path, scrolled }: { locale: Locale; path: string; scrolled: boolean }) {
  return (
    <div className={"inline-flex items-center text-[0.68rem] font-bold " + (scrolled ? "text-ink/50" : "text-white/65")} aria-label="Language selector">
      {locales.map((item) => (
        <Link key={item} href={localizedPath(item, path)} aria-current={item === locale ? "page" : undefined} className={"rounded-md px-2 py-1.5 transition-colors " + (item === locale ? (scrolled ? "bg-white text-azure-800 shadow-sm" : "bg-white text-ink") : "hover:text-azure-500")}>{localeMeta[item].shortLabel}</Link>
      ))}
    </div>
  );
}
