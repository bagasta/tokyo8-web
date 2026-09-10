"use client";
import { useState, useEffect } from "react";
import { Beaker, Sprout, Shield } from "@/components/ui/icons";

type Particle = { left: number; delay: number; duration: number; size: number; opacity: number };

const createParticles = (): Particle[] =>
  Array.from({ length: 20 }, (_, i) => ({
    left: (i / 20) * 100 + Math.random() * 3,
    delay: Math.random() * 6,
    duration: 5 + Math.random() * 5,
    size: 3 + Math.random() * 4,
    opacity: 0.06 + Math.random() * 0.1,
  }));

const steps = [
  {
    n: "01",
    icon: <Beaker size={24} />,
    title: "Aktivasi Biologis",
    desc: "Senyawa biostimulan diaplikasikan langsung ke zona perakaran untuk memicu reaksi metabolisme dan menghidupkan kembali ekosistem alami tanah dari dalam.",
  },
  {
    n: "02",
    icon: <Sprout size={24} />,
    title: "Aktivasi Perakaran",
    desc: "Konsorsium mikroba bekerja memperluas jangkauan akar agar tanaman lebih optimal menyerap nutrisi.",
  },
  {
    n: "03",
    icon: <Shield size={24} />,
    title: "Ketahanan Jangka Panjang",
    desc: "Populasi mikroba tumbuh secara mandiri, menjaga kesuburan tanah musim demi musim.",
  },
];

export default function HowItWorks() {
  // Client-only: random values must not run during SSR.
  const [particles, setParticles] = useState<Particle[]>([]);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setParticles(createParticles()));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      id="cara-kerja"
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #071a26 0%, #0a2535 45%, #0d3040 100%)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "url(/mikroba-bg.png)", backgroundSize: "600px", backgroundRepeat: "repeat", opacity: 0.04, mixBlendMode: "screen" }}
      />
      <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p, i) => (
          <div key={i} className="absolute rounded-full" style={{
            left: p.left + "%", top: "-20px",
            width: p.size + "px", height: p.size * 3 + "px",
            background: `linear-gradient(180deg, rgba(27,208,250,${p.opacity}) 0%, rgba(27,208,250,0) 100%)`,
            animation: `microbeDrop ${p.duration}s ${p.delay}s linear infinite`,
          }} />
        ))}
      </div>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-ink/70" />
      <div className="absolute inset-x-0 top-0 h-20 pointer-events-none bg-gradient-to-b from-ink/45 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 py-24 lg:py-32">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-[2.2rem] font-semibold leading-[1.1] text-white sm:text-[3rem]">
            Cara kerjanya<br />sederhana.
          </h2>
          <p className="mt-5 text-[1rem] leading-7 text-white/60">
            Pendekatan biologis yang memperbaiki tanah dari dalam — bukan menutupi gejalanya.
          </p>
        </div>

        <div className="mt-[4.5rem] grid gap-5 md:grid-cols-3 lg:gap-8">
          {steps.map((s) => (
            <div
              key={s.n}
              className="group relative rounded-lg border border-white/[0.11] p-8 backdrop-blur-md transition-all hover:border-azure-200/35 lg:p-10"
              style={{ background: "rgba(255,255,255,0.055)" }}
            >
              <div className="flex items-start justify-between mb-8">
                <span className="grid h-12 w-12 place-items-center rounded-md bg-azure-100/15 text-azure-100 ring-1 ring-azure-100/20">
                  {s.icon}
                </span>
                <span className="text-5xl font-semibold tabular-nums text-white/[0.07]">{s.n}</span>
              </div>
              <h3 className="text-[1.18rem] font-semibold text-white">{s.title}</h3>
              <p className="mt-3 text-[0.94rem] leading-7 text-white/60">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
