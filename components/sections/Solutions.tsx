import Image from "next/image";
import Link from "next/link";
import { copy, localPath, type Locale } from "@/lib/locales";

function getSolutions(locale: Locale) {
  return [
  {
    tag: copy(locale, "Untuk Petani & Kebun", "For farmers and growers", "農業従事者・農場向け"),
    title: copy(locale, "Beli Pupuk Hayati", "Buy biofertilizer", "微生物肥料を購入"),
    desc: copy(locale, "Konsentrat mikroba siap pakai untuk diaplikasikan di lahan.", "A microbial concentrate ready for field application.", "農地にそのまま施用できる微生物濃縮液です。"),
    image: "/docs/padi.webp",
    imageAlt: copy(locale, "Bulir padi di lahan pertanian", "Rice heads in the field", "水田の稲穂"),
    points: [
      copy(locale, "Produk siap pakai, mudah diaplikasikan", "Ready to use and easy to apply", "すぐに使えて施用が簡単"),
      copy(locale, "Bersertifikat JAS Organik", "Certified to Organic JAS standards", "有機JAS認証"),
      copy(locale, "Tersedia eceran hingga grosir", "Available in retail and wholesale quantities", "小売・卸売に対応"),
    ],
    cta: copy(locale, "Beli Produk", "Buy TOKYO8", "TOKYO8を購入"),
    href: "#pembelian",
  },
  {
    tag: copy(locale, "Untuk Perkebunan & Estate", "For plantations and estates", "大規模農園向け"),
    title: copy(locale, "Sewa Pabrik Portabel (LCU)", "Rent a portable production unit (LCU)", "可搬型生産ユニット（LCU）をレンタル"),
    desc: copy(locale, "Produksi pupuk hayati sendiri di lokasi. Unit produksi portabel untuk kebutuhan skala besar dengan biaya jauh lebih efisien.", "Produce biofertilizer on site. The portable unit is designed for operations that need larger volumes.", "農場内で微生物肥料を生産できます。大規模な利用に対応する可搬型ユニットです。"),
    image: "/docs/nuang-mikroba.webp",
    imageAlt: copy(locale, "Penuangan larutan mikroba TOKYO8 di lapangan", "Pouring the TOKYO8 microbial solution in the field", "現場でTOKYO8の微生物液を注ぐ様子"),
    points: [
      copy(locale, "Produksi mandiri di lokasi kebun", "On-site production at your plantation", "農場内で自社生産"),
      copy(locale, "Biaya per liter jauh lebih rendah", "Lower production cost per liter", "1リットル当たりの生産コストを削減"),
      copy(locale, "Pendampingan teknis penuh dari tim kami", "Technical support from our team", "当社チームによる技術サポート"),
    ],
    cta: copy(locale, "Info Sewa Pabrik", "Portable unit rental details", "レンタルの詳細"),
    href: "/ai/kemitraan/lcu",
  },
];

}

export default function Solutions({ locale }: { locale: Locale }) {
  return (
    <section id="solusi" className="relative border-t border-tokyo bg-white">
      <div className="mx-auto w-full max-w-7xl px-6 py-12 lg:px-10 lg:py-16">

        <div className="max-w-2xl mb-10">
          <h2 className="text-[2.2rem] font-semibold leading-[1.08] text-black sm:text-[3rem]">
            {copy(locale, "Produk dan pabrik portabel", "Products and portable production", "製品と可搬型生産ユニット")}
          </h2>
          <p className="mt-5 text-[1rem] leading-7 text-black">
            {copy(locale, "Pilih membeli produk siap pakai, atau produksi sendiri dengan pabrik portabel kami.", "Buy ready-to-use biofertilizer or produce it on site with a portable unit.", "すぐに使える製品の購入、または可搬型ユニットを使った現地生産を選べます。")}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-7">
          {getSolutions(locale).map((s) => (
            <div
              key={s.title}
              className="flex flex-col border-t border-tokyo pt-4"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col pt-5">
                <p className="mb-2 text-sm">{s.tag}</p>
                <h3 className="text-[1.35rem] font-semibold text-black">{s.title}</h3>
                <p className="mt-3 text-[0.96rem] leading-7 text-black">{s.desc}</p>

                <ul className="mt-5 flex-1 list-disc space-y-2 pl-5">
                  {s.points.map((p) => (
                    <li key={p} className="text-sm leading-6">
                      {p}
                    </li>
                  ))}
                </ul>

                <Link
                  href={localPath(s.href, locale)}
                  className="mt-6 inline-flex items-center gap-2 self-start bg-tokyo px-4 py-3 text-sm font-semibold hover:underline"
                >
                  {s.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
