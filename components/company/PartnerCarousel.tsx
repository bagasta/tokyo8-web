"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevLeft, ChevRight } from "@/components/ui/icons";

const partners = [
  { name: "NIO — Mega Inovasi Organik", src: "/partners/nio.png", width: 708, height: 282 },
  { name: "Trubus — Sentra Bibit Tanaman & Sarana Pertanian", src: "/partners/trubus.webp", width: 421, height: 164 },
  { name: "CAN", src: "/partners/can.png", width: 422, height: 473 },
  { name: "Elevam", src: "/partners/elevam.png", width: 447, height: 447 },
  { name: "Kementerian Desa dan Pembangunan Daerah Tertinggal", src: "/partners/kemendes-pdt.png", width: 447, height: 447 },
];

export default function PartnerCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(media.matches);

    updatePreference();
    media.addEventListener("change", updatePreference);

    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (isPaused || reducedMotion) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % partners.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, [isPaused, reducedMotion]);

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + partners.length) % partners.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % partners.length);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Mitra TOKYO8 Indonesia"
      className="mt-12 overflow-hidden rounded-lg border border-ink/[0.08] bg-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {partners.map((partner, index) => (
            <figure
              key={partner.name}
              aria-hidden={index !== activeIndex}
              className="flex h-52 w-full shrink-0 items-center justify-center p-8 sm:h-60 sm:p-10"
            >
              <Image
                src={partner.src}
                alt={index === activeIndex ? partner.name : ""}
                width={partner.width}
                height={partner.height}
                sizes="(max-width: 1280px) 100vw, 76rem"
                className="max-h-28 max-w-[min(100%,25rem)] object-contain sm:max-h-32"
                style={{ height: "auto", width: "auto" }}
              />
            </figure>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-ink/[0.08] px-4 py-3 sm:px-5">
        <button
          type="button"
          aria-label="Tampilkan mitra sebelumnya"
          onClick={showPrevious}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-ink transition-colors hover:bg-earth-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure-500"
        >
          <ChevLeft size={19} />
        </button>

        <div className="min-w-0 text-center">
          <p className="truncate text-sm font-medium text-ink">{partners[activeIndex].name}</p>
          <div className="mt-2 flex items-center justify-center gap-2" aria-label={`Mitra ${activeIndex + 1} dari ${partners.length}`}>
            {partners.map((partner, index) => (
              <button
                key={partner.name}
                type="button"
                aria-label={`Tampilkan ${partner.name}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure-500 ${index === activeIndex ? "w-6 bg-azure-600" : "w-1.5 bg-ink/20 hover:bg-ink/40"}`}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          aria-label="Tampilkan mitra berikutnya"
          onClick={showNext}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-ink transition-colors hover:bg-earth-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure-500"
        >
          <ChevRight size={19} />
        </button>
      </div>
    </div>
  );
}
