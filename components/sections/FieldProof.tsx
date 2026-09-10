"use client";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Quote, Sprout, ChevLeft, ChevRight, MapPin } from "@/components/ui/icons";
import { t, type Locale } from "@/lib/i18n";

const reviews = [
  { id: "r1", quote: "Tanah kami terasa jauh lebih gembur. Perakaran tanaman lebih sehat dari sebelumnya.", name: "Pak Hardi", role: "Manajer Kebun", region: "Sumatra Utara", img: "/docs/padi.jpg" },
  { id: "r2", quote: "Tanah yang dulu padat kini remah. Akar tumbuh lebih rimbun dan kuat.", name: "Bu Siti", role: "Petani Hortikultura", region: "Jawa Barat", img: "/docs/pegang-padi.png" },
  { id: "r3", quote: "Biaya pemupukan lebih terkendali sejak memadukan TOKYO8 dengan pupuk makro.", name: "Pak Agus", role: "Ketua Koperasi Tani", region: "Kalimantan Selatan", img: "/docs/pegang-kol.png" },
  { id: "r4", quote: "Saat curah hujan tinggi, tanaman kami jauh lebih tangguh. Kondisi perakaran jauh lebih baik.", name: "Pak Dedi", role: "Mitra Perkebunan", region: "Sulawesi Selatan", img: "/docs/padi.jpg" },
  { id: "r5", quote: "Tanah lebih gembur dan kami bisa mengefisiensikan penggunaan pupuk kimia di lahan sawit.", name: "Pak Rudi", role: "Manajer Estate", region: "Sumatra Selatan", img: "/docs/pegang-padi.png" },
];

const regions = ["Sumatra", "Jawa", "Kalimantan", "Sulawesi"];

export default function FieldProof({ locale }: { locale: Locale }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollTo = (idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.children[idx] as HTMLElement;
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  const go = (dir: number) => {
    const next = Math.max(0, Math.min(reviews.length - 1, active + dir));
    setActive(next);
    scrollTo(next);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handler = () => {
      const children = [...el.children] as HTMLElement[];
      if (!children.length) return;
      const cardW = children[0].offsetWidth + 24;
      const idx = Math.round(el.scrollLeft / cardW);
      setActive(Math.max(0, Math.min(reviews.length - 1, idx)));
    };
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, []);

  return (
    <section id="validasi" className="relative border-t border-ink/[0.06] bg-white">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">

        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-[2.2rem] font-semibold leading-[1.1] text-ink sm:text-[3rem]">
            {t(locale, "proof.title").split("\n").map((line, index) => <span key={line}>{index ? <br /> : null}{line}</span>)}
          </h2>
          <p className="mt-5 text-[1rem] leading-7 text-ink/60">
            {t(locale, "proof.body")}
          </p>
          <div className="mt-6 flex items-center justify-center flex-wrap gap-2">
            {regions.map((r) => (
              <span key={r} className="inline-flex items-center gap-1.5 rounded-md bg-azure-50 px-3.5 py-1.5 text-[0.82rem] font-medium text-azure-800 ring-1 ring-azure-100">
                <MapPin size={13} className="text-azure-600" /> {r}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-16 relative">
          <button
            onClick={() => go(-1)}
            disabled={active === 0}
            className="absolute -left-4 top-[40%] z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-md bg-white text-ink/55 shadow-lg shadow-ink/10 ring-1 ring-ink/[0.08] transition-all hover:text-azure-700 hover:ring-azure-200 disabled:pointer-events-none disabled:opacity-25 lg:-left-6"
          >
            <ChevLeft size={22} />
          </button>
          <button
            onClick={() => go(1)}
            disabled={active === reviews.length - 1}
            className="absolute -right-4 top-[40%] z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-md bg-white text-ink/55 shadow-lg shadow-ink/10 ring-1 ring-ink/[0.08] transition-all hover:text-azure-700 hover:ring-azure-200 disabled:pointer-events-none disabled:opacity-25 lg:-right-6"
          >
            <ChevRight size={22} />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth pb-4"
            style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none" }}
          >
            {reviews.map((r) => (
              <div
                key={r.id}
                className="shrink-0 w-[85vw] overflow-hidden rounded-lg bg-earth-50 ring-1 ring-ink/[0.07] transition-all hover:shadow-lg hover:shadow-ink/[0.05] hover:ring-azure-200 sm:w-[420px] lg:w-[440px]"
                style={{ scrollSnapAlign: "start" }}
              >
                <div className="relative w-full overflow-hidden" style={{ aspectRatio: "16/9" }}>
                  <Image src={r.img} alt={r.name} fill sizes="(max-width: 640px) 85vw, 440px" className="object-cover object-center" />
                </div>
                <div className="p-7">
                  <Quote size={22} className="text-azure-400" />
	                  <p className="mt-4 text-[1rem] leading-7 text-ink/70">&ldquo;{r.quote}&rdquo;</p>
                  <div className="mt-6 flex items-center gap-3 pt-5 border-t border-ink/[0.06]">
                    <span className="grid h-9 w-9 place-items-center rounded-md bg-azure-500/10 text-azure-700">
                      <Sprout size={16} />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-ink">{r.name}</div>
                      <div className="text-[0.75rem] text-ink/50">{r.role} · {r.region}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 flex items-center justify-center gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => { setActive(i); scrollTo(i); }}
                className={"h-1.5 rounded-full transition-all " + (i === active ? "w-8 bg-azure-600" : "w-1.5 bg-ink/15 hover:bg-ink/30")}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
