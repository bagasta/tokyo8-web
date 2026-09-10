import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import PartnerCarousel from "@/components/company/PartnerCarousel";
import { Award, Building2, Factory, Globe, MapPin, Microbe, Sprout } from "@/components/ui/icons";
import { localeMeta, localizedPath, type Locale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Company Profile",
  description:
    "Profil PT Tokyo Delapan Indonesia, penyedia solusi pertanian biologis berteknologi Jepang.",
  alternates: {
    canonical: "/company-profile",
    languages: {
      id: "/company-profile",
      en: "/en/company-profile",
      ja: "/ja/company-profile",
      "x-default": "/company-profile",
    },
  },
  openGraph: {
    title: "Company Profile — TOKYO8",
    description: "Mengenal visi, misi, solusi, sertifikasi, dan komitmen pertanian biologis TOKYO8 Indonesia.",
    url: "/company-profile",
  },
};

const companyCopy: Record<Locale, Record<string, string>> = {
  id: {
    "hero.title": "Menumbuhkan masa depan pertanian dari dalam tanah.", "hero.body": "TOKYO8 Indonesia menghadirkan teknologi mikroba Jepang untuk membangun ekosistem tanah yang lebih hidup, produktif, dan berkelanjutan.", "hero.strains": "Strain mikroba", "hero.efficiency": "Potensi efisiensi pupuk kimia", "hero.certification": "Sertifikasi Organik",
    "direction.eyebrow": "Arah perusahaan", "direction.title": "Pertanian yang pulih bersama alam.", "vision.title": "Visi", "vision.body": "Menjadi perusahaan pertanian biologis terdepan yang memajukan pertanian berkelanjutan melalui pemulihan ekosistem tanah dengan teknologi mikroba.", "mission.title": "Misi", "mission.body": "Menyediakan solusi mikroba yang mudah diakses dan berbasis sains untuk meningkatkan aktivitas biologis tanah, perkembangan tanaman, serta efisiensi nutrisi.",
    "history.title": "Berakar dari Jepang, bertumbuh untuk pertanian Indonesia.", "history.intro": "TOKYO8 GLOBAL didirikan oleh perusahaan induk kami, Taiyo Yuka Co. Sejak berdiri pada 1963, Taiyo Yuka berkomitmen pada daur ulang sumber daya dan upcycling melalui teknologi yang menjawab kebutuhan masyarakat.", "history.body": "Berlandaskan visi pendiri, bisnis grup telah bergerak menuju berbagai tujuan pembangunan berkelanjutan bahkan sebelum SDGs diperkenalkan. TOKYO8 merupakan salah satu wujud komitmen tersebut: inovasi upcycling yang membawa teknologi mikroba Jepang ke sektor pertanian.", "history.impact": "Melalui TOKYO8, kami mengambil bagian dalam tantangan global untuk mengurangi kemiskinan—SDG 1:", "history.impactEmphasis": "No Poverty", "history.impactEnd": "—dengan mendorong solusi pertanian yang lebih produktif, efisien, dan berkelanjutan.", "history.imageAlt": "Lanskap pertanian dan fasilitas pengolahan sumber daya di Jepang",
    "approach.eyebrow": "Pendekatan & dampak", "approach.title": "Mengaktifkan potensi biologis di bawah permukaan.", "approach.bodyOne": "TOKYO8 Indonesia menghadirkan pupuk hayati dan biostimulan berteknologi Jepang yang mengandung ±1.500 strain mikroba. Solusi ini membantu mengaktifkan ekosistem tanah dan perakaran dari dalam.", "approach.bodyTwo": "Di lapangan, teknologi TOKYO8 terbukti mendukung efisiensi penggunaan pupuk kimia hingga 30–40%, memperbaiki struktur tanah, dan membangun ketahanan jangka panjang untuk hortikultura hingga perkebunan kelapa sawit di Indonesia.", "approach.imageAlt": "Aplikasi konsentrat mikroba TOKYO8 di lahan", "approach.imageLabel": "Teknologi mikroba Jepang", "approach.imageCaption": "Untuk tanah yang lebih aktif, tanaman yang lebih tangguh.",
    "profile.eyebrow": "Profil perusahaan", "business.eyebrow": "Kegiatan usaha", "business.title": "Solusi biologis yang siap diterapkan.", "business.body": "Distribusi dan penjualan pupuk hayati atau konsentrat mikroba siap pakai untuk lahan dan perkebunan, serta penyewaan Pabrik Portabel (Local Cultivation Unit / LCU) untuk produksi pupuk mandiri dalam skala besar bagi B2B dan koperasi.",
    "partners.eyebrow": "Kemitraan", "partners.title": "Mitra yang bertumbuh bersama kami.", "partners.body": "TOKYO8 Indonesia bekerja sama dengan organisasi dan pelaku pertanian untuk memperluas penerapan solusi biologis di Indonesia.",
    "certification.eyebrow": "Sertifikasi", "certification.body": "Komitmen terhadap standar pertanian organik.", "access.eyebrow": "Akses", "access.headquarters": "Kantor pusat", "cta.eyebrow": "Mari bertumbuh bersama", "cta.title": "Bicarakan kebutuhan pertanian Anda.", "cta.link": "Hubungi TOKYO8",
    "detail.name": "Nama resmi", "detail.office": "Kantor pusat", "detail.phone": "Telepon", "detail.email": "Email",
  },
  en: {
    "hero.title": "Growing the future of agriculture from the soil up.", "hero.body": "TOKYO8 Indonesia brings Japanese microbial technology to build healthier, more productive, and sustainable soil ecosystems.", "hero.strains": "Microbial strains", "hero.efficiency": "Potential fertilizer efficiency", "hero.certification": "Organic certification",
    "direction.eyebrow": "Company direction", "direction.title": "Agriculture restored with nature.", "vision.title": "Vision", "vision.body": "To become a leading biological agriculture company advancing sustainable farming through the restoration of soil ecosystems with microbial technology.", "mission.title": "Mission", "mission.body": "To provide accessible, science-based microbial solutions that improve soil biological activity, plant development, and nutrient efficiency.",
    "history.title": "Rooted in Japan, growing for Indonesian agriculture.", "history.intro": "TOKYO8 GLOBAL was established by our parent company, Taiyo Yuka Co. Since its founding in 1963, Taiyo Yuka has been committed to resource recycling and upcycling through technology that responds to society's needs.", "history.body": "Guided by its founder's vision, the group had pursued sustainable-development goals even before the SDGs were introduced. TOKYO8 embodies that commitment: an upcycling innovation that brings Japanese microbial technology to agriculture.", "history.impact": "Through TOKYO8, we take part in the global challenge of reducing poverty—SDG 1:", "history.impactEmphasis": "No Poverty", "history.impactEnd": "—by advancing agricultural solutions that are more productive, efficient, and sustainable.", "history.imageAlt": "Agricultural landscape and a resource-processing facility in Japan",
    "approach.eyebrow": "Approach & impact", "approach.title": "Activating biological potential below the surface.", "approach.bodyOne": "TOKYO8 Indonesia provides Japanese microbial biofertilizer and biostimulant technology containing approximately 1,500 microbial strains. The solution helps activate soil and root ecosystems from within.", "approach.bodyTwo": "In the field, TOKYO8 technology helps support 30–40% more efficient chemical fertilizer use, improves soil structure, and builds long-term resilience for horticulture and oil-palm plantations in Indonesia.", "approach.imageAlt": "Applying TOKYO8 microbial concentrate in a field", "approach.imageLabel": "Japanese microbial technology", "approach.imageCaption": "For more active soil and more resilient crops.",
    "profile.eyebrow": "Company profile", "business.eyebrow": "Business activities", "business.title": "Biological solutions ready to implement.", "business.body": "Distribution and sale of ready-to-use biofertilizer and microbial concentrates for farms and plantations, as well as rental of Portable Factories (Local Cultivation Units / LCUs) for independent, large-scale fertilizer production by B2B customers and cooperatives.",
    "partners.eyebrow": "Partnerships", "partners.title": "Partners growing with us.", "partners.body": "TOKYO8 Indonesia works with organizations and agricultural stakeholders to broaden the adoption of biological solutions in Indonesia.",
    "certification.eyebrow": "Certification", "certification.body": "Commitment to organic agriculture standards.", "access.eyebrow": "Access", "access.headquarters": "Head office", "cta.eyebrow": "Let's grow together", "cta.title": "Discuss your agricultural needs.", "cta.link": "Contact TOKYO8",
    "detail.name": "Legal name", "detail.office": "Head office", "detail.phone": "Telephone", "detail.email": "Email",
  },
  ja: {
    "hero.title": "土壌から、農業の未来を育てる。", "hero.body": "TOKYO8 Indonesiaは、日本の微生物技術で、より健やかで生産性が高く、持続可能な土壌生態系づくりを支えます。", "hero.strains": "微生物菌株", "hero.efficiency": "肥料効率の可能性", "hero.certification": "有機認証",
    "direction.eyebrow": "企業の方向性", "direction.title": "自然とともに、農業を再生する。", "vision.title": "ビジョン", "vision.body": "微生物技術による土壌生態系の再生を通じて、持続可能な農業を前進させる生物農業のリーディングカンパニーを目指します。", "mission.title": "ミッション", "mission.body": "土壌の生物活性、植物の生育、養分効率を高める、利用しやすく科学に基づいた微生物ソリューションを提供します。",
    "history.title": "日本に根を張り、インドネシア農業とともに育つ。", "history.intro": "TOKYO8 GLOBALは、親会社である太陽油化株式会社によって設立されました。1963年の創業以来、太陽油化は社会のニーズに応える技術を通じ、資源循環とアップサイクリングに取り組んでいます。", "history.body": "創業者のビジョンに基づき、グループはSDGsが提唱される以前から持続可能な開発目標に向けて取り組んできました。TOKYO8はそのコミットメントを体現する、農業へ日本の微生物技術を届けるアップサイクリングのイノベーションです。", "history.impact": "TOKYO8を通じて、私たちは貧困削減という世界的な課題、SDG 1：", "history.impactEmphasis": "貧困をなくそう", "history.impactEnd": "に取り組み、より生産的で効率的、かつ持続可能な農業ソリューションを推進します。", "history.imageAlt": "日本の農地と資源処理施設の風景",
    "approach.eyebrow": "アプローチと価値", "approach.title": "土壌の下に眠る生物学的な可能性を引き出す。", "approach.bodyOne": "TOKYO8 Indonesiaは、約1,500種の微生物菌株を含む日本のバイオ肥料・バイオスティミュラント技術を提供しています。このソリューションは土壌と根の生態系を内側から活性化します。", "approach.bodyTwo": "圃場では、TOKYO8技術は化学肥料の使用効率を30〜40%高めることを支え、土壌構造を改善し、インドネシアの園芸およびアブラヤシ農園に長期的な強さをもたらします。", "approach.imageAlt": "圃場でTOKYO8微生物濃縮液を施用する様子", "approach.imageLabel": "日本の微生物技術", "approach.imageCaption": "より活発な土壌と、より強い作物のために。",
    "profile.eyebrow": "会社概要", "business.eyebrow": "事業内容", "business.title": "すぐに導入できる生物学的ソリューション。", "business.body": "農地・農園向けのすぐに使えるバイオ肥料および微生物濃縮液の流通・販売、ならびにB2B顧客と協同組合向けの大規模な自社肥料生産のためのポータブル工場（Local Cultivation Unit / LCU）のレンタルを行います。",
    "partners.eyebrow": "パートナーシップ", "partners.title": "ともに成長するパートナー。", "partners.body": "TOKYO8 Indonesiaは、インドネシアにおける生物学的ソリューションの導入を広げるため、団体や農業関係者と協力しています。",
    "certification.eyebrow": "認証", "certification.body": "有機農業の基準へのコミットメント。", "access.eyebrow": "アクセス", "access.headquarters": "本社", "cta.eyebrow": "ともに育てましょう", "cta.title": "農業に関するご要望をお聞かせください。", "cta.link": "TOKYO8へお問い合わせ",
    "detail.name": "法人名", "detail.office": "本社", "detail.phone": "電話", "detail.email": "メール",
  },
};

export function CompanyProfileContent({ locale }: { locale: Locale }) {
  const c = companyCopy[locale];
  const companyDetails = [
    [c["detail.name"], "PT Tokyo Delapan Indonesia"],
    [c["detail.office"], "Alamanda Tower Lantai 2, Cilandak, Jakarta Selatan"],
    [c["detail.phone"], "08222-10000-89"],
    [c["detail.email"], "tokyodelapan@gmail.com"],
  ] as [string, string][];

  return (
    <main lang={localeMeta[locale].lang} className="min-h-screen bg-earth-50">
      <Nav locale={locale} path="/company-profile" />

      <section className="relative isolate overflow-hidden bg-ink">
        <div className="absolute inset-0 opacity-45">
          <Image
            src="/docs/walking.jpg"
            alt=""
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-azure-900/60" />
        <div className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-azure-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-36 lg:px-10 lg:pb-28 lg:pt-44">
          <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3.5 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-white/85 backdrop-blur-md">
            <Building2 size={14} />
            Company Profile
          </span>
          <h1 className="mt-7 max-w-3xl text-[2.8rem] font-semibold leading-[1.03] text-white sm:text-[3.7rem] lg:text-[4.7rem]">
            {c["hero.title"]}
          </h1>
          <p className="mt-7 max-w-2xl text-[1.05rem] leading-8 text-white/75 sm:text-[1.13rem]">
            {c["hero.body"]}
          </p>

          <div className="mt-12 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-7 border-t border-white/15 pt-8 sm:grid-cols-3">
            {[
              ["±1.500", c["hero.strains"]],
              ["30–40%", c["hero.efficiency"]],
              ["JAS", c["hero.certification"]],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-[1.65rem] font-semibold leading-none text-white">{value}</p>
                <p className="mt-2 text-[0.7rem] font-medium uppercase tracking-[0.08em] text-white/60">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-ink/[0.07] bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-10 lg:py-24">
          <div>
            <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-azure-700">{c["direction.eyebrow"]}</p>
            <h2 className="mt-4 text-[2rem] font-semibold leading-tight text-ink sm:text-[2.55rem]">{c["direction.title"]}</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <article className="rounded-lg bg-earth-100 p-7 ring-1 ring-ink/[0.06]">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-azure-500/15 text-azure-700"><Sprout size={20} /></span>
              <h3 className="mt-6 text-[1.15rem] font-semibold text-ink">{c["vision.title"]}</h3>
              <p className="mt-3 text-[0.95rem] leading-7 text-ink/65">
                {c["vision.body"]}
              </p>
            </article>
            <article className="rounded-lg bg-earth-100 p-7 ring-1 ring-ink/[0.06]">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-azure-500/15 text-azure-700"><Microbe size={20} /></span>
              <h3 className="mt-6 text-[1.15rem] font-semibold text-ink">{c["mission.title"]}</h3>
              <p className="mt-3 text-[0.95rem] leading-7 text-ink/65">
                {c["mission.body"]}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/[0.07] bg-earth-50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-azure-700">Business · About Us</p>
              <h2 className="mt-4 max-w-2xl text-[2rem] font-semibold leading-tight text-ink sm:text-[2.7rem]">{c["history.title"]}</h2>
            </div>
            <div className="max-w-2xl text-[1rem] leading-8 text-ink/65">
              <p>
                {c["history.intro"]}
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-16">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-ink shadow-xl shadow-ink/10">
              <Image
                src="/docs/tokyo8-upcycling-japan.webp"
                alt={c["history.imageAlt"]}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
            </div>
            <div className="max-w-xl text-[1rem] leading-8 text-ink/65">
              <p>
                {c["history.body"]}
              </p>
              <p className="mt-5">
                {c["history.impact"]} <em>{c["history.impactEmphasis"]}</em> {c["history.impactEnd"]}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-earth-50">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1fr_0.9fr] lg:px-10 lg:py-28">
          <div>
            <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-azure-700">{c["approach.eyebrow"]}</p>
            <h2 className="mt-4 max-w-2xl text-[2rem] font-semibold leading-tight text-ink sm:text-[2.7rem]">{c["approach.title"]}</h2>
            <p className="mt-6 max-w-2xl text-[1rem] leading-8 text-ink/65">
              {c["approach.bodyOne"]}
            </p>
            <p className="mt-5 max-w-2xl text-[1rem] leading-8 text-ink/65">
              {c["approach.bodyTwo"]}
            </p>
          </div>
          <div className="relative min-h-80 overflow-hidden rounded-lg bg-ink shadow-2xl shadow-ink/15">
            <Image
              src="/docs/nuang-mikroba.jpg"
              alt={c["approach.imageAlt"]}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.13em] text-azure-200">{c["approach.imageLabel"]}</p>
              <p className="mt-2 text-[1.1rem] font-medium leading-7">{c["approach.imageCaption"]}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/[0.07] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-azure-700">{c["profile.eyebrow"]}</p>
            <h2 className="mt-4 text-[2rem] font-semibold leading-tight text-ink sm:text-[2.7rem]">PT Tokyo Delapan Indonesia</h2>
          </div>

          <dl className="mt-12 grid overflow-hidden rounded-lg border border-ink/[0.08] sm:grid-cols-2">
            {companyDetails.map(([label, value], index) => (
              <div key={label} className={`p-6 ${index % 2 === 0 ? "sm:border-r sm:border-ink/[0.08]" : ""} ${index < 4 ? "border-b border-ink/[0.08]" : ""}`}>
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-ink/45">{label}</dt>
                <dd className="mt-2 text-[0.98rem] font-medium leading-7 text-ink/80">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:px-10 lg:py-28">
          <div>
            <span className="grid h-11 w-11 place-items-center rounded-md bg-azure-500/15 text-azure-200"><Factory size={22} /></span>
            <p className="mt-7 text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-azure-200">{c["business.eyebrow"]}</p>
            <h2 className="mt-4 text-[2rem] font-semibold leading-tight sm:text-[2.65rem]">{c["business.title"]}</h2>
          </div>
          <p className="self-end text-[1.05rem] leading-9 text-white/72">
            {c["business.body"]}
          </p>
        </div>
      </section>

      <section className="border-b border-ink/[0.07] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-azure-700">{c["partners.eyebrow"]}</p>
            <h2 className="mt-4 text-[2rem] font-semibold leading-tight text-ink sm:text-[2.7rem]">{c["partners.title"]}</h2>
            <p className="mt-5 text-[1rem] leading-8 text-ink/60">{c["partners.body"]}</p>
          </div>

          <PartnerCarousel />
        </div>
      </section>

      <section className="bg-earth-50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="max-w-xl">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-azure-700">{c["certification.eyebrow"]}</p>
            <div className="mt-6 flex items-center gap-5 rounded-lg border border-azure-200 bg-white p-7 shadow-sm">
              <span className="grid h-13 w-13 place-items-center rounded-full bg-azure-500/15 text-azure-700"><Award size={25} /></span>
              <div>
                <h2 className="text-[1.35rem] font-semibold text-ink">JAS Organik</h2>
                <p className="mt-1 text-[0.94rem] leading-6 text-ink/60">{c["certification.body"]}</p>
              </div>
            </div>

            <div className="mt-12">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-azure-700">{c["access.eyebrow"]}</p>
              <div className="mt-5 flex gap-4 rounded-lg bg-white p-7 ring-1 ring-ink/[0.07]">
                <span className="mt-0.5 text-azure-700"><MapPin size={22} /></span>
                <div>
                  <h2 className="font-semibold text-ink">{c["access.headquarters"]}</h2>
                  <address className="mt-2 not-italic text-[0.96rem] leading-7 text-ink/65">Alamanda Tower Lantai 2,<br />Cilandak, Jakarta Selatan</address>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-azure-600">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-14 lg:flex-row lg:items-center lg:px-10">
          <div>
            <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-white/65">{c["cta.eyebrow"]}</p>
            <h2 className="mt-3 text-[1.8rem] font-semibold leading-tight text-white sm:text-[2.25rem]">{c["cta.title"]}</h2>
          </div>
          <Link href={localizedPath(locale, "/#kontak")} className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-[0.94rem] font-semibold text-azure-800 transition-colors hover:bg-azure-50">
            {c["cta.link"]}
            <Globe size={17} />
          </Link>
        </div>
      </section>

      <Footer locale={locale} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "PT Tokyo Delapan Indonesia",
            url: absoluteUrl(localizedPath(locale, "/company-profile")),
            address: {
              "@type": "PostalAddress",
              streetAddress: "Alamanda Tower 2nd Floor, Cilandak",
              addressLocality: "Jakarta Selatan",
              addressCountry: "ID",
            },
            telephone: "08222-10000-89",
            email: "tokyodelapan@gmail.com",
            parentOrganization: {
              "@type": "Organization",
              name: "Taiyo Yuka Co.",
            },
          }),
        }}
      />
    </main>
  );
}

export default function CompanyProfilePage() {
  return <CompanyProfileContent locale="id" />;
}
