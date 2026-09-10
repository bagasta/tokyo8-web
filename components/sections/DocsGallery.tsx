import Image from "next/image";
import { t, type Locale } from "@/lib/i18n";

const photos = (locale: Locale) => [
  { src: "/docs/pegang-padi.png", alt: t(locale, "gallery.harvest"), caption: t(locale, "gallery.harvest") },
  { src: "/docs/nuang-mikroba.jpg", alt: t(locale, "gallery.application"), caption: t(locale, "gallery.application") },
  { src: "/docs/pegang-kol.png", alt: t(locale, "gallery.cabbage"), caption: t(locale, "gallery.cabbage") },
  { src: "/docs/walking.jpg", alt: t(locale, "gallery.visit"), caption: t(locale, "gallery.visit") },
  { src: "/docs/padi.jpg", alt: t(locale, "gallery.rice"), caption: t(locale, "gallery.rice") },
];

export default function DocsGallery({ locale }: { locale: Locale }) {
  return (
    <section className="border-t border-ink/[0.06] bg-earth-50">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">

        <div className="text-center max-w-lg mx-auto mb-14">
          <h2 className="text-[2.2rem] font-semibold leading-[1.1] text-ink sm:text-[3rem]">
            {t(locale, "gallery.title").split("\n").map((line, index) => <span key={line}>{index ? <br /> : null}{line}</span>)}
          </h2>
          <p className="mt-5 text-[1rem] leading-7 text-ink/60">
            {t(locale, "gallery.body")}
          </p>
        </div>

        {/* Desktop: asymmetric grid */}
        <div className="hidden md:grid grid-cols-3 grid-rows-2 gap-3 h-[560px]">
          <div className="group relative row-span-2 cursor-pointer overflow-hidden rounded-lg">
            <Image src="/docs/pegang-padi.png" alt={t(locale, "gallery.harvest")} fill
              sizes="(max-width: 768px) 80vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-md bg-ink/40 px-3 py-1.5 text-[0.74rem] font-medium uppercase text-white/85 backdrop-blur-sm">{t(locale, "gallery.harvest")}</span>
          </div>

          <div className="group relative cursor-pointer overflow-hidden rounded-lg">
            <Image src="/docs/nuang-mikroba.jpg" alt={t(locale, "gallery.application")} fill
              sizes="(max-width: 768px) 80vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-md bg-ink/40 px-3 py-1.5 text-[0.74rem] font-medium uppercase text-white/85 backdrop-blur-sm">{t(locale, "gallery.application")}</span>
          </div>

          <div className="group relative cursor-pointer overflow-hidden rounded-lg">
            <Image src="/docs/pegang-kol.png" alt={t(locale, "gallery.cabbage")} fill
              sizes="(max-width: 768px) 80vw, 33vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-md bg-ink/40 px-3 py-1.5 text-[0.74rem] font-medium uppercase text-white/85 backdrop-blur-sm">{t(locale, "gallery.cabbage")}</span>
          </div>

          <div className="group relative cursor-pointer overflow-hidden rounded-lg">
            <Image src="/docs/walking.jpg" alt={t(locale, "gallery.visit")} fill
              sizes="(max-width: 768px) 80vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-md bg-ink/40 px-3 py-1.5 text-[0.74rem] font-medium uppercase text-white/85 backdrop-blur-sm">{t(locale, "gallery.visit")}</span>
          </div>

          <div className="group relative cursor-pointer overflow-hidden rounded-lg">
            <Image src="/docs/padi.jpg" alt={t(locale, "gallery.rice")} fill
              sizes="(max-width: 768px) 80vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-md bg-ink/40 px-3 py-1.5 text-[0.74rem] font-medium uppercase text-white/85 backdrop-blur-sm">{t(locale, "gallery.rice")}</span>
          </div>
        </div>

        {/* Mobile: horizontal scroll */}
        <div className="md:hidden flex gap-3 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {photos(locale).map((p) => (
            <div key={p.src} className="relative h-72 w-64 shrink-0 overflow-hidden rounded-lg">
              <Image src={p.src} alt={p.alt} fill sizes="80vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 rounded-md bg-ink/40 px-3 py-1.5 text-[0.74rem] font-medium uppercase text-white/85 backdrop-blur-sm">{p.caption}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
