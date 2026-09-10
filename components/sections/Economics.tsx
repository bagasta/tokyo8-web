import { Coins, Check, X, Sprout, ArrowRight } from "@/components/ui/icons";
import { lines, t, type Locale } from "@/lib/i18n";

function CompareRow({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3">
      <span className={"grid h-5 w-5 shrink-0 place-items-center rounded-md " + (ok ? "bg-azure-500/15 text-azure-700" : "bg-earth-300/25 text-earth-700")}>
        {ok ? <Check size={12} /> : <X size={12} />}
      </span>
      <span className={"text-[0.9rem] leading-6 " + (ok ? "text-ink/75" : "text-ink/45 line-through decoration-ink/20")}>{children}</span>
    </li>
  );
}

export default function Economics({ locale }: { locale: Locale }) {
  const stats = [{ value: "30–40%", label: t(locale, "economy.efficiency") }, { value: "1.500+", label: t(locale, "economy.strains") }];
  return (
    <section id="ekonomi" className="relative border-t border-azure-100 bg-azure-50/60">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">

        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-[2.2rem] font-semibold leading-[1.1] text-ink sm:text-[3rem]">
            {t(locale, "economy.title").split("\n").map((line, index) => <span key={line}>{index ? <br /> : null}{line}</span>)}
          </h2>
          <p className="mt-5 text-[1rem] leading-7 text-ink/60">
            {t(locale, "economy.body")}
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-lg grid-cols-2 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-[2.15rem] font-semibold leading-none text-azure-700 sm:text-[2.65rem]">{s.value}</div>
              <div className="mt-2 text-[0.78rem] font-medium uppercase leading-5 text-ink/55">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl gap-5 md:grid-cols-2">
          <div className="rounded-lg bg-white p-7 ring-1 ring-ink/[0.07]">
            <div className="flex items-center gap-3 mb-6">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-earth-100 text-earth-700">
                <Coins size={18} />
              </span>
              <h3 className="text-[0.95rem] font-semibold text-ink/65">{t(locale, "economy.chemical")}</h3>
            </div>
            <ul className="space-y-3">
              {lines(locale, "economy.chemicalPoints").map((point) => <CompareRow key={point} ok={false}>{point}</CompareRow>)}
            </ul>
          </div>

          <div className="relative rounded-lg bg-white p-7 ring-1 ring-azure-300 shadow-lg shadow-azure-900/10">
            <span className="absolute -top-3 right-5 rounded-md bg-azure-700 px-3 py-1 text-[0.68rem] font-semibold uppercase text-white">
              {t(locale, "economy.recommended")}
            </span>
            <div className="flex items-center gap-3 mb-6">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-azure-700 text-white shadow-md shadow-azure-900/15">
                <Sprout size={18} />
              </span>
              <h3 className="text-[0.95rem] font-semibold text-ink">{t(locale, "economy.combo")}</h3>
            </div>
            <ul className="space-y-3">
              {lines(locale, "economy.comboPoints").map((point) => <CompareRow key={point} ok>{point}</CompareRow>)}
            </ul>
          </div>
        </div>

        <div className="mt-10 text-center">
          <a href="#kontak" className="inline-flex items-center gap-2 text-[0.9rem] font-semibold text-azure-700 transition-colors hover:text-azure-500">
            {t(locale, "economy.cta")}
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
