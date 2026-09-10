import Link from "next/link";
import Image from "next/image";
import { localizedPath, t, type Locale } from "@/lib/i18n";

export default function Footer({ locale = "id" }: { locale?: Locale }) {
  const cols = [
    { h: t(locale, "footer.products"), links: [{ label: t(locale, "footer.how"), href: localizedPath(locale, "/#cara-kerja") }, { label: t(locale, "footer.proof"), href: localizedPath(locale, "/#validasi") }, { label: t(locale, "footer.certification"), href: localizedPath(locale, "/#cara-kerja") }] },
    { h: t(locale, "footer.partnership"), links: [{ label: t(locale, "footer.consult"), href: localizedPath(locale, "/#kontak") }, { label: t(locale, "footer.partner"), href: localizedPath(locale, "/#kontak") }, { label: t(locale, "footer.distributor"), href: localizedPath(locale, "/#kontak") }] },
    { h: t(locale, "footer.company"), links: [{ label: t(locale, "footer.profile"), href: localizedPath(locale, "/company-profile") }, { label: t(locale, "footer.japan"), href: localizedPath(locale, "/#cara-kerja") }, { label: t(locale, "footer.contact"), href: localizedPath(locale, "/#kontak") }] },
  ];
  return (
    <footer className="border-t border-ink/[0.08] bg-earth-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-14">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div className="max-w-xs">
            <Link href={localizedPath(locale)}>
              <Image
                src="/logo-horizontal.svg"
                alt="TOKYO8"
                width={160}
                height={44}
                className=""
                style={{ height: "2.5rem", width: "auto" }}
              />
            </Link>
            <p className="mt-4 text-[0.92rem] leading-7 text-ink/60">
              {t(locale, "footer.description")}
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <h4 className="text-[0.78rem] font-semibold uppercase text-ink/45">{c.h}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-[0.94rem] text-ink/65 transition-colors hover:text-azure-700">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink/[0.07] pt-7 sm:flex-row">
          <p className="text-[0.85rem] text-ink/45">{t(locale, "footer.rights")}</p>
          <div className="flex items-center gap-4">
            <a
              href="/llms.txt"
              rel="noopener noreferrer"
              aria-label="AI Documentation Index — llms.txt"
              className="inline-flex items-center gap-1.5 rounded-md bg-ink/[0.05] px-3 py-1.5 text-[0.75rem] font-medium text-ink/45 ring-1 ring-ink/[0.07] transition-all hover:bg-azure-50 hover:text-azure-700 hover:ring-azure-200"
            >
              <span>AI Index</span>
              <span className="text-ink/25">/llms.txt</span>
            </a>
            <p className="text-[0.85rem] text-ink/45">Tersertifikasi JAS Organik · Teknologi Jepang</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
