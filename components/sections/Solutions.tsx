import Image from "next/image";
import { Check, ArrowRight, ShoppingBag, Factory } from "@/components/ui/icons";

const solutions = [
  {
    tag: "Untuk Petani & Kebun",
    title: "Beli Pupuk Hayati",
    desc: "Konsentrat mikroba siap pakai. Tinggal aplikasikan ke lahan Anda — cocok untuk semua jenis tanaman.",
    image: "/docs/pegang-padi.png",
    points: [
      "Produk siap pakai, mudah diaplikasikan",
      "Bersertifikat JAS Organik",
      "Tersedia eceran hingga grosir",
    ],
    cta: "Beli Produk",
    icon: <ShoppingBag size={18} />,
    featured: false,
  },
  {
    tag: "Untuk Perkebunan & Estate",
    title: "Sewa Pabrik Portabel (LCU)",
    desc: "Produksi pupuk hayati sendiri di lokasi. Unit produksi portabel untuk kebutuhan skala besar dengan biaya jauh lebih efisien.",
    image: "/docs/nuang-mikroba.jpg",
    points: [
      "Produksi mandiri di lokasi kebun",
      "Biaya per liter jauh lebih rendah",
      "Pendampingan teknis penuh dari tim kami",
    ],
    cta: "Info Sewa Pabrik",
    icon: <Factory size={18} />,
    featured: true,
  },
];

export default function Solutions() {
  return (
    <section id="solusi" className="relative border-t border-ink/[0.06] bg-earth-50">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">

        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 text-[0.76rem] font-semibold uppercase text-azure-700">
            <span className="h-px w-6 bg-azure-500/50" />
            Solusi TOKYO8
            <span className="h-px w-6 bg-azure-500/50" />
          </span>
          <h2 className="mt-5 text-[2.2rem] font-semibold leading-[1.08] text-ink sm:text-[3rem]">
            Dua cara bermitra.
          </h2>
          <p className="mt-5 text-[1rem] leading-7 text-ink/60">
            Pilih membeli produk siap pakai, atau produksi sendiri dengan pabrik portabel kami.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:gap-7">
          {solutions.map((s) => (
            <div
              key={s.title}
              className={
                "group relative flex flex-col overflow-hidden rounded-lg bg-white transition-all duration-300 hover:-translate-y-1 " +
                (s.featured
                  ? "ring-1 ring-azure-300 shadow-xl shadow-azure-900/10"
                  : "ring-1 ring-ink/[0.08] shadow-sm hover:shadow-lg hover:shadow-ink/[0.05]")
              }
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
                <span className="absolute left-4 top-4 inline-flex items-center rounded-md bg-white/90 px-3 py-1.5 text-[0.7rem] font-semibold uppercase text-ink/70 backdrop-blur-sm">
                  {s.tag}
                </span>
              </div>

              <div className="flex flex-col flex-1 p-7 lg:p-8">
                <h3 className="text-[1.35rem] font-semibold text-ink">{s.title}</h3>
                <p className="mt-3 text-[0.96rem] leading-7 text-ink/60">{s.desc}</p>

                <ul className="mt-6 space-y-3 flex-1">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3">
                      <span className="grid place-items-center h-5 w-5 shrink-0 rounded-md bg-azure-500/15 text-azure-600">
                        <Check size={12} />
                      </span>
                      <span className="text-[0.92rem] leading-6 text-ink/70">{p}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#kontak"
                  className={
                    "mt-8 group/btn inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-[0.92rem] font-semibold transition-all " +
                    (s.featured
                      ? "bg-azure-600 text-white shadow-lg shadow-azure-900/15 hover:bg-azure-500"
                      : "bg-ink/[0.05] text-ink hover:bg-ink/[0.09]")
                  }
                >
                  {s.icon}
                  {s.cta}
                  <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-0.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
