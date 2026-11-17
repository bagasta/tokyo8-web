import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import PartnerLogos from "@/components/sections/PartnerLogos";
import StructuredData from "@/components/seo/StructuredData";
import { absoluteUrl, jsonLd, shareMetadata } from "@/lib/seo";
import { copy, localPath, localeAlternates, type Locale } from "@/lib/locales";
import { routeLocale, type LocaleParams } from "@/lib/route-locale";

const profilePath = "/company-profile";

function profileMetadata(locale: Locale) {
  const title = copy(locale, "Profil PT Tokyo Delapan Indonesia", "About PT Tokyo Delapan Indonesia", "PT Tokyo Delapan Indonesia 会社概要");
  const description = copy(locale, "Kenali PT Tokyo Delapan Indonesia, penyedia pupuk hayati TOKYO8 dan pabrik portabel untuk perkebunan. Lihat sejarah, mitra, serta kontak kantor Jakarta.", "Learn about the company behind TOKYO8 in Indonesia, its Japanese roots, partners, and Jakarta office.", "TOKYO8を展開するPT Tokyo Delapan Indonesiaの沿革、パートナー、ジャカルタの連絡先をご紹介します。");
  return { title, description };
}

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await routeLocale(params);
  const { title, description } = profileMetadata(locale);
  const path = localPath(profilePath, locale);
  return {
    title,
    description,
    alternates: { canonical: path, languages: localeAlternates(profilePath) },
    ...shareMetadata(path, `${title} | TOKYO8`, description, locale),
  };
}

export default async function CompanyProfile({ params }: LocaleParams) {
  const locale = await routeLocale(params);
  const { title, description } = profileMetadata(locale);
  return (
    <>
      <StructuredData data={[
        jsonLd.organization,
        {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: absoluteUrl(localPath(profilePath, locale)),
          name: title,
          description,
          inLanguage: locale,
          mainEntity: { "@id": jsonLd.organization["@id"] },
        },
      ]} />
      <Nav page="profile" locale={locale} />
      <main className="mx-auto max-w-7xl px-6 lg:px-10">
        <section className="pb-10 pt-10 lg:pb-14 lg:pt-16">
          <p className="mb-4 border-l-4 border-tokyo pl-3 text-sm font-semibold">{copy(locale, "Profil Perusahaan", "Company profile", "会社概要")}</p>
          <div className="grid items-end gap-4 md:grid-cols-[1.4fr_1fr] md:gap-10">
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
              PT Tokyo Delapan Indonesia
            </h1>
            <p className="max-w-md text-base leading-7 lg:text-lg lg:leading-8">
              {copy(locale, "Kami menyediakan pupuk hayati berteknologi Jepang dan unit produksi portabel untuk pertanian Indonesia.", "We provide biofertilizer developed with Japanese technology and portable production units for Indonesian agriculture.", "インドネシアの農業に、日本の技術を活用した微生物肥料と可搬型生産ユニットを提供しています。")}
            </p>
          </div>

          <div className="mt-7 grid md:mt-9 md:grid-cols-[1.55fr_1fr]">
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[22rem] lg:min-h-[26rem]">
              <Image
                src="/docs/nuang-mikroba.webp"
                alt={copy(locale, "Penuangan larutan mikroba TOKYO8 di lapangan", "Pouring the TOKYO8 microbial solution in the field", "現場でTOKYO8の微生物液を注ぐ様子")}
                fill
                sizes="(min-width: 1280px) 730px, (min-width: 768px) 60vw, 100vw"
                className="object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <section aria-labelledby="sekilas" className="bg-tokyo p-6 sm:p-8 lg:p-10">
              <h2 id="sekilas" className="text-2xl font-semibold tracking-tight">{copy(locale, "Sekilas perusahaan", "Company at a glance", "会社情報")}</h2>
              <dl className="mt-5 divide-y divide-black/20 border-y border-black/20 text-sm">
                <div className="py-3">
                  <dt className="font-semibold">{copy(locale, "Asal teknologi", "Technology origin", "技術の由来")}</dt>
                  <dd className="mt-1">{copy(locale, "Taiyo Yuka Co., Jepang", "Taiyo Yuka Co., Japan", "株式会社太陽油化（日本）")}</dd>
                </div>
                <div className="py-3">
                  <dt className="font-semibold">{copy(locale, "Bidang usaha", "Business activities", "事業内容")}</dt>
                  <dd className="mt-1">{copy(locale, "Pupuk hayati dan unit produksi portabel", "Biofertilizer and portable production units", "微生物肥料と可搬型生産ユニット")}</dd>
                </div>
                <div className="py-3">
                  <dt className="font-semibold">{copy(locale, "Kantor pusat", "Head office", "本社")}</dt>
                  <dd className="mt-1">{copy(locale, "Cilandak, Jakarta Selatan", "Cilandak, South Jakarta", "南ジャカルタ、チランダック")}</dd>
                </div>
              </dl>
              <a href="#kantor" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 hover:no-underline">
                {copy(locale, "Lihat informasi kontak", "View contact details", "連絡先を見る")}
              </a>
            </section>
          </div>
        </section>

        <section className="border-t border-black/15 py-8 lg:py-12">
          <h2 className="text-2xl font-semibold tracking-tight">{copy(locale, "Dari Jepang ke lahan Indonesia", "From Japan to Indonesian farms", "日本からインドネシアの農地へ")}</h2>
          <div className="mt-3 grid gap-6 leading-7 sm:grid-cols-2 lg:gap-16">
            <p className="max-w-lg">{copy(locale, "TOKYO8 Global didirikan oleh Taiyo Yuka Co., perusahaan Jepang yang bergerak di bidang daur ulang sumber daya sejak 1963.", "TOKYO8 Global was founded by Taiyo Yuka Co., a Japanese company active in resource recycling since 1963.", "TOKYO8 Globalは、1963年から資源リサイクルに取り組む日本の株式会社太陽油化によって設立されました。")}</p>
            <p className="max-w-lg">{copy(locale, "Di Indonesia, kami mendistribusikan pupuk hayati siap pakai dan menyediakan unit produksi portabel (LCU) bagi perkebunan dan koperasi yang ingin memproduksi pupuk hayati di lokasi.", "In Indonesia, we distribute ready-to-use biofertilizer and supply portable production units (LCUs) to plantations and cooperatives that want to produce it on site.", "インドネシアでは、すぐに使える微生物肥料を販売し、現地生産を希望する農園や農業協同組合に可搬型生産ユニット（LCU）を提供しています。")}</p>
          </div>
        </section>

        <section className="grid gap-6 border-t border-black/15 py-8 sm:grid-cols-2 lg:gap-16 lg:py-12" aria-label={copy(locale, "Visi dan misi", "Vision and mission", "ビジョンとミッション")}>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">{copy(locale, "Visi", "Vision", "ビジョン")}</h2>
            <p className="mt-3 max-w-lg leading-7">{copy(locale, "Mendorong pertanian berkelanjutan dengan memulihkan ekosistem tanah melalui teknologi mikroba.", "Advance sustainable agriculture by restoring soil ecosystems through microbial technology.", "微生物技術で土壌の生態系を回復し、持続可能な農業を推進します。")}</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">{copy(locale, "Misi", "Mission", "ミッション")}</h2>
            <p className="mt-3 max-w-lg leading-7">{copy(locale, "Menyediakan solusi mikroba yang mudah diakses petani untuk mendukung aktivitas biologis tanah, pertumbuhan tanaman, dan pemanfaatan nutrisi.", "Make microbial solutions accessible to farmers to support soil biology, plant growth, and nutrient use.", "農業従事者が利用しやすい微生物資材を提供し、土壌の生物活性、植物の生育、養分の利用を支えます。")}</p>
          </div>
        </section>

        <PartnerLogos variant="profile" locale={locale} />

        <section id="kantor" className="grid gap-6 border-t border-black/15 py-8 md:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-12">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{copy(locale, "Kantor dan kontak", "Office and contact", "オフィス・お問い合わせ")}</h2>
            <address className="mt-4 leading-7 not-italic">
              {copy(locale, "Alamanda Tower, Lantai 2", "Alamanda Tower, 2nd floor", "Alamanda Tower 2階")}<br />{copy(locale, "Cilandak, Jakarta Selatan", "Cilandak, South Jakarta", "南ジャカルタ、チランダック")}
            </address>
          </div>
          <div className="self-end">
            <a href="mailto:tokyodelapan@gmail.com" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:no-underline">
              tokyodelapan@gmail.com
            </a>
            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href={localPath("/#kontak", locale)} className="inline-flex min-h-12 items-center rounded-sm border border-tokyo bg-tokyo px-5 py-2.5 text-sm font-semibold hover:border-black hover:underline">
                {copy(locale, "Hubungi tim TOKYO8", "Contact the TOKYO8 team", "TOKYO8チームに問い合わせ")}
              </Link>
              <Link href={localPath("/ai/produk/sertifikasi-jas", locale)} className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 hover:no-underline">
                {copy(locale, "Lihat sertifikasi JAS", "View JAS certification", "有機JAS認証について")}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
