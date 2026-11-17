import { copy, languageNames, locales, localPath, type Locale } from "@/lib/locales";

export default function LanguageSwitcher({ locale, path }: { locale: Locale; path: string }) {
  return (
    <details className="group relative shrink-0">
      <summary
        aria-label={copy(locale, "Pilih bahasa", "Choose language", "言語を選択")}
        className="flex min-h-11 cursor-pointer list-none items-center gap-1 px-2 text-xs font-semibold uppercase hover:underline sm:text-sm [&::-webkit-details-marker]:hidden"
      >
        {locale}<span aria-hidden="true" className="text-[0.65rem]">▾</span>
      </summary>
      <ul className="absolute right-0 z-40 min-w-40 border border-black/20 bg-white p-1 shadow-sm">
        {locales.map((language) => (
          <li key={language}>
            <a href={localPath(path, language)} hrefLang={language} lang={language} aria-current={locale === language ? "page" : undefined}
              className="flex min-h-11 items-center px-3 text-sm hover:underline aria-[current=page]:bg-tokyo/20">
              {languageNames[language]}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
