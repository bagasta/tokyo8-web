import Image from "next/image";
import Link from "next/link";
import { copy, localPath, type Locale } from "@/lib/locales";

export default function Hero({ locale }: { locale: Locale }) {
  return (
    <section id="beranda" className="bg-white">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-8 py-9 md:grid-cols-[0.9fr_1.1fr] md:gap-12 lg:py-14">
          <div>
            <p className="mb-4 text-sm font-semibold">{copy(locale, "Pupuk hayati berteknologi Jepang", "Biofertilizer developed with Japanese technology", "日本の技術を活用した微生物肥料")}</p>
            <h1 className="max-w-xl text-[clamp(2.45rem,5vw,4.65rem)] font-semibold leading-[0.99] tracking-[-0.045em] text-balance">
              {copy(locale, "Mikroba untuk tanah yang lebih hidup", "Microbes for healthier soil", "微生物の力で、土を健やかに")}
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 lg:text-lg">
              {copy(locale, "TOKYO8 adalah pupuk hayati dan biostimulan mikroba berteknologi Jepang. Tersedia siap pakai atau diproduksi di kebun dengan pabrik portabel.", "TOKYO8 is a microbial biofertilizer and biostimulant developed with Japanese technology. Buy it ready to use or produce it on site with a portable unit.", "TOKYO8は、日本の技術を活用した微生物肥料・バイオスティミュラントです。製品を購入してすぐに使うことも、可搬型ユニットで農場内にて生産することもできます。")}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1">
              <a href="#solusi" className="inline-flex min-h-11 items-center bg-tokyo px-5 py-3 text-sm font-semibold hover:underline">
                {copy(locale, "Lihat solusi TOKYO8", "Explore TOKYO8 products", "TOKYO8の製品を見る")}
              </a>
              <Link href={localPath("/company-profile", locale)} className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 hover:no-underline">
                {copy(locale, "Tentang perusahaan", "About the company", "会社概要")}
              </Link>
            </div>
          </div>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/docs/nuang-mikroba.webp"
                alt={copy(locale, "Penuangan larutan mikroba TOKYO8 di lapangan", "Pouring the TOKYO8 microbial solution in the field", "現場でTOKYO8の微生物液を注ぐ様子")}
                fill
                sizes="(min-width: 1280px) 635px, (min-width: 768px) 51vw, 100vw"
                className="object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
