import Image from "next/image";
import { ArrowRight, Factory } from "@/components/ui/icons";
import { t, type Locale } from "@/lib/i18n";

export default function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="relative flex min-h-[680px] items-center overflow-hidden lg:min-h-[820px]">
      <div className="absolute inset-0">
        <Image src="/docs/nuang-mikroba.jpg" alt="" fill className="object-cover object-center" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/25" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-[7.5rem] lg:px-10 lg:pb-24 lg:pt-36">
        <div className="max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3.5 py-2 text-[0.72rem] font-semibold uppercase text-white/85 backdrop-blur-md">
            {t(locale, "hero.eyebrow")}
          </span>

          <h1 className="mt-7 max-w-4xl text-[2.65rem] font-semibold leading-[1.04] text-white text-balance sm:text-[3.45rem] lg:text-[4.35rem]">
            {t(locale, "hero.titleA")}
            <br />
            <span className="text-azure-200">
              {t(locale, "hero.titleB")}
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-[1.08rem] leading-8 text-white/75">
            {t(locale, "hero.body")}
          </p>

          <div className="mt-10 flex flex-col gap-3.5 sm:flex-row">
            <a
              href="#solusi"
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-azure-500 px-7 py-3.5 text-[0.95rem] font-semibold text-white shadow-lg shadow-ink/20 transition-all hover:bg-azure-400"
            >
              {t(locale, "hero.solutions")}
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#kontak"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-white/10 px-7 py-3.5 text-[0.95rem] font-semibold text-white ring-1 ring-white/25 backdrop-blur-md transition-all hover:bg-white/20"
            >
              <Factory size={17} />
              {t(locale, "hero.factory")}
            </a>
          </div>

          <div className="mt-14 grid max-w-xl grid-cols-3 gap-5 border-t border-white/15 pt-8">
            {[
              { value: "1.500+", label: t(locale, "hero.strains") },
              { value: "JAS", label: t(locale, "hero.certification") },
              { value: "30+", label: t(locale, "hero.research") },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-[1.6rem] font-semibold leading-none text-white">{s.value}</div>
                <div className="mt-2 text-[0.72rem] font-medium uppercase leading-4 text-white/60">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
