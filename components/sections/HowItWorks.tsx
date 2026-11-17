import { copy, type Locale } from "@/lib/locales";

function getSteps(locale: Locale) {
  return [
  {
    title: copy(locale, "Inokulasi tanah", "Introduce microbes to the soil", "土壌への微生物の導入"),
    desc: copy(locale, "Mikroba aktif dimasukkan langsung ke zona akar untuk membangun ekosistem tanah dari dalam.", "Active microbes are introduced into the root zone to support the soil ecosystem.", "活性のある微生物を根の周辺に施用し、土壌の生態系を支えます。"),
  },
  {
    title: copy(locale, "Aktivasi perakaran", "Support root activity", "根の働きをサポート"),
    desc: copy(locale, "Konsorsium mikroba bekerja memperluas jangkauan akar agar tanaman lebih optimal menyerap nutrisi.", "The microbial community supports root development and helps plants take up nutrients.", "微生物の働きが根の発達を支え、植物の養分吸収を助けます。"),
  },
  {
    title: copy(locale, "Ketahanan jangka panjang", "Support soil over time", "長期的な土づくり"),
    desc: copy(locale, "Populasi mikroba tumbuh secara mandiri, menjaga kesuburan tanah musim demi musim.", "The microbial population grows and helps maintain soil fertility across growing seasons.", "微生物が増殖し、作期を重ねても土壌の肥沃度を保つのに役立ちます。"),
  },
];

}

export default function HowItWorks({ locale }: { locale: Locale }) {
  return (
    <section id="cara-kerja" className="border-y border-black/15 bg-white">
      <div className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          {copy(locale, "Cara kerja TOKYO8", "How TOKYO8 works", "TOKYO8の仕組み")}
        </h2>
        <div className="mt-6 grid items-center gap-6 md:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <figure className="border border-black/15">
            <svg viewBox="0 0 420 245" role="img" aria-label={copy(locale, "Ilustrasi penampang tanah dengan mikroba berwarna biru di sekitar akar tanaman", "Soil cross-section showing microbes around plant roots", "植物の根の周囲にいる微生物を示した土壌断面図")} className="h-auto w-full">
              <path d="M0 90H420V245H0Z" fill="var(--color-tokyo)" fillOpacity=".16" />
              <path d="M0 90H420" stroke="currentColor" strokeOpacity=".35" />
              <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                <path d="M198 94c1-18 3-39 2-60m0 36c-9-24-26-34-47-33 8 21 23 33 47 33zm0-13c7-24 25-36 49-38-6 22-23 36-49 38z" strokeWidth="3" />
                <path d="M198 89c-2 22-3 45-20 66-11 16-15 37-28 59m47-103c4 29 20 41 28 57s6 33 16 47m-47-90c-13 10-28 14-39 27s-15 27-27 34m70-73c14 7 23 10 34 24s29 19 37 36m-83-36c-3 24-5 39 4 56m-34-44c-21 4-32 14-42 28m111-10c-1 16-10 21-8 34m14-67c16 2 27 4 38 15" strokeWidth="2.6" />
                <path d="M156 152l-21 3m42 2-22 8m9 17-1 18m-13 14-13 6m51-31 9 17m39-6 14 6m-29-19-15 9m48-39 17 1m-9 9 4 14m-37-45 1-13m-75 43-10 5" strokeWidth="1.5" />
              </g>
              <g fill="var(--color-tokyo)" stroke="currentColor" strokeWidth="1">
                <circle cx="161" cy="113" r="4" /><circle cx="137" cy="130" r="3" />
                <circle cx="172" cy="139" r="4" /><circle cx="130" cy="162" r="4" />
                <circle cx="154" cy="176" r="3" /><circle cx="119" cy="196" r="4" />
                <circle cx="173" cy="205" r="4" /><circle cx="203" cy="169" r="4" />
                <circle cx="201" cy="217" r="3" /><circle cx="221" cy="225" r="4" />
                <circle cx="245" cy="187" r="4" /><circle cx="257" cy="211" r="3" />
                <circle cx="266" cy="189" r="4" /><circle cx="280" cy="160" r="3" />
                <circle cx="248" cy="119" r="4" /><circle cx="220" cy="110" r="3" />
              </g>
              <path d="M252 143h35l21-21" fill="none" stroke="currentColor" strokeWidth="1" />
              <text x="309" y="119" fill="currentColor" fontSize="14">{copy(locale, "Zona akar", "Root zone", "根の周辺")}</text>
            </svg>
            <figcaption className="border-t border-black/15 px-4 py-2.5 text-sm">{copy(locale, "Titik biru menggambarkan mikroba di sekitar akar.", "Blue dots show microbes around the roots.", "青い点は根の周囲の微生物を示しています。")}</figcaption>
          </figure>
          <ol className="divide-y divide-black/15">
          {getSteps(locale).map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-3 py-4 first:pt-0 last:pb-0">
              <span aria-hidden="true" className="pt-1 text-sm font-semibold tabular-nums">{index + 1}.</span>
              <div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 max-w-lg leading-7">{step.desc}</p>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
