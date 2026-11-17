import Image from "next/image";
import Link from "next/link";
import { copy, localPath, type Locale } from "@/lib/locales";

function footerLinks(locale: Locale) {
  return [
  {
    title: copy(locale, "Perusahaan", "Company", "会社情報"),
    items: [
      { label: copy(locale, "Profil Perusahaan", "Company profile", "会社概要"), href: "/company-profile" },
      { label: copy(locale, "Mitra TOKYO8", "TOKYO8 partners", "TOKYO8のパートナー"), href: "/company-profile#mitra" },
      { label: copy(locale, "Sertifikasi JAS", "JAS certification", "有機JAS認証"), href: "/ai/produk/sertifikasi-jas" },
    ],
  },
  {
    title: copy(locale, "Produk", "Products", "製品情報"),
    items: [
      { label: copy(locale, "Solusi TOKYO8", "TOKYO8 solutions", "TOKYO8の製品・サービス"), href: "/#solusi" },
      { label: copy(locale, "Pabrik portabel", "Portable production unit", "可搬型生産ユニット"), href: "/ai/kemitraan/lcu" },
      { label: copy(locale, "Dokumentasi produk", "Product documentation", "製品資料"), href: "/ai-ready" },
    ],
  },
];

}

export default function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t-4 border-tokyo bg-white">
      <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-10 lg:pt-10">
        <div className="grid grid-cols-2 gap-x-5 gap-y-7 md:grid-cols-[1.4fr_1fr_1fr_1.25fr]">
          <div className="col-span-2 md:col-span-1">
            <Link href={localPath("/", locale)} className="inline-flex min-h-11 items-center">
              <Image src="/logo-horizontal.webp" alt="TOKYO8" width={640} height={360} sizes="100px" className="h-14 w-auto" />
            </Link>
            <p className="max-w-xs text-sm leading-6">{copy(locale, "Pupuk hayati berteknologi Jepang dan unit produksi portabel untuk pertanian Indonesia.", "Japanese microbial technology and portable production units for Indonesian agriculture.", "インドネシアの農業に、日本の微生物技術と可搬型生産ユニットを提供します。")}</p>
          </div>
          {footerLinks(locale).map(({ title, items }) => (
            <div key={title}>
              <p className="font-semibold">{title}</p>
              <ul className="mt-1">
                {items.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={localPath(href, locale)} className="inline-flex min-h-11 items-center text-sm underline-offset-4 hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 md:col-span-1">
            <p className="font-semibold">{copy(locale, "Kantor Jakarta", "Jakarta office", "ジャカルタオフィス")}</p>
            <address className="mt-2 text-sm leading-6 not-italic">
              {copy(locale, "Alamanda Tower, lantai 2", "Alamanda Tower, 2nd floor", "Alamanda Tower 2階")}<br />
              {copy(locale, "Cilandak, Jakarta Selatan", "Cilandak, South Jakarta", "南ジャカルタ、チランダック")}
            </address>
            <a href="mailto:tokyodelapan@gmail.com" className="inline-flex min-h-11 max-w-full items-center text-sm break-all underline underline-offset-4">
              tokyodelapan@gmail.com
            </a>
          </div>
        </div>
        <div className="mt-6 border-t border-black/15 py-4 text-sm">© 2026 PT Tokyo Delapan Indonesia</div>
      </div>
    </footer>
  );
}
