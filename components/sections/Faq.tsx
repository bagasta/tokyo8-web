import { copy, localPath, type Locale } from "@/lib/locales";

function getQuestions(locale: Locale) {
  return [
  {
    question: copy(locale, "Apa bedanya pupuk organik, pupuk hayati, dan biostimulan?", "How do organic fertilizers, biofertilizers, and biostimulants differ?", "有機肥料、微生物肥料、バイオスティミュラントの違いは？"),
    answer: copy(locale, "Pupuk organik berasal dari bahan organik dan digunakan untuk memasok hara atau memperbaiki kondisi tanah. Pupuk hayati mengandalkan mikroorganisme hidup. Biostimulan membantu proses alami tanaman, misalnya pemanfaatan nutrisi. TOKYO8 adalah pupuk hayati dan biostimulan berbasis mikroba.", "Organic fertilizers come from organic materials and supply nutrients or improve soil. Biofertilizers rely on living microorganisms. Biostimulants support natural plant processes such as nutrient use. TOKYO8 is a microbial biofertilizer and biostimulant.", "有機肥料は有機物を原料とし、養分の供給や土壌の改善に使います。微生物肥料は生きた微生物の働きを利用します。バイオスティミュラントは養分の利用など、植物本来の働きを助けます。TOKYO8は微生物を活用した肥料・バイオスティミュラントです。"),
    link: { href: "/ai/produk/tokyo8", label: copy(locale, "Kenali pupuk hayati TOKYO8", "About TOKYO8 biofertilizer", "TOKYO8の微生物肥料について") },
  },
  {
    question: copy(locale, "Apakah TOKYO8 menggantikan pupuk NPK atau urea?", "Does TOKYO8 replace NPK or urea fertilizer?", "TOKYO8はNPK肥料や尿素の代わりになりますか？"),
    answer: copy(locale, "TOKYO8 digunakan bersama pupuk seperti NPK dan urea untuk membantu akar menyerap nutrisi. Penyesuaian dosis pupuk dilakukan bertahap sesuai kondisi lahan.", "Use TOKYO8 alongside NPK or urea to support nutrient uptake by roots. Adjust fertilizer rates gradually based on field conditions.", "TOKYO8はNPK肥料や尿素と併用し、根の養分吸収を助けます。施肥量は圃場の状況に応じて段階的に調整してください。"),
  },
  {
    question: copy(locale, "Untuk tanaman apa saja TOKYO8 digunakan?", "Which crops has TOKYO8 been used on?", "どのような作物に使用されていますか？"),
    answer: copy(locale, "TOKYO8 telah digunakan pada padi, tanaman hortikultura, sawit, dan karet.", "TOKYO8 has been used on rice, horticultural crops, oil palm, and rubber.", "稲、園芸作物、アブラヤシ、ゴムノキで使用されています。"),
  },
  {
    question: copy(locale, "Bagaimana cara menentukan dosis dan jadwal aplikasi?", "How do I decide how much and when to apply?", "使用量や施用時期はどう決めますか？"),
    answer: copy(locale, "Aplikasi TOKYO8 dapat mengikuti jadwal pemupukan rutin. Untuk panduan dosis, sampaikan jenis tanaman dan kondisi lahan saat berkonsultasi dengan tim TOKYO8.", "Apply TOKYO8 on your regular fertilization schedule. For rate guidance, tell the TOKYO8 team what you grow and describe your field conditions.", "通常の施肥スケジュールに合わせて施用できます。使用量の相談時には、作物の種類と圃場の状況をTOKYO8チームにお伝えください。"),
    link: { href: "#kontak", label: copy(locale, "Konsultasi dengan tim TOKYO8", "Ask the TOKYO8 team", "TOKYO8チームに相談") },
  },
  {
    question: copy(locale, "Di mana saya bisa membeli TOKYO8 satuan?", "Where can I buy TOKYO8 in retail quantities?", "TOKYO8はどこで個人購入できますか？"),
    answer: copy(locale, "TOKYO8 tersedia melalui Tokopedia, Shopee, dan TikTok Shop. Pilih marketplace yang biasa Anda gunakan.", "TOKYO8 is available on Tokopedia, Shopee, and TikTok Shop.", "Tokopedia、Shopee、TikTok Shopで購入できます。"),
    link: { href: "#pembelian", label: copy(locale, "Lihat pilihan marketplace", "View online stores", "オンラインショップを見る") },
  },
  {
    question: copy(locale, "Apa itu pabrik portabel (LCU)?", "What is a portable production unit (LCU)?", "可搬型生産ユニット（LCU）とは？"),
    answer: copy(locale, "LCU adalah unit yang memungkinkan perkebunan atau koperasi memproduksi larutan mikroba di dekat lokasi penggunaan.", "An LCU lets plantations or cooperatives produce microbial solution close to where it will be applied.", "農園や農業協同組合が施用場所の近くで微生物液を生産できる装置です。"),
    link: { href: "/ai/kemitraan/lcu", label: copy(locale, "Baca tentang pabrik portabel", "About portable production units", "可搬型生産ユニットの詳細") },
  },
];

}

export default function Faq({ locale }: { locale: Locale }) {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="border-t border-black/15 bg-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 lg:grid-cols-[1fr_2fr] lg:gap-12 lg:px-10 lg:py-14">
        <h2 id="faq-heading" className="text-4xl font-semibold tracking-tight sm:text-5xl">{copy(locale, "FAQ TOKYO8", "TOKYO8 FAQ", "TOKYO8 よくある質問")}</h2>
        <div className="divide-y divide-black/15 border-y border-black/15">
          {getQuestions(locale).map(({ question, answer, link }) => (
            <details key={question} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden">
                {question}
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14" />
                  <path d="M12 5v14" className="group-open:hidden" />
                </svg>
              </summary>
              <div className="max-w-2xl pb-4 pr-6 text-sm leading-6 sm:text-base sm:leading-7">
                <p>{answer}</p>
                {link && (
                  <a href={localPath(link.href, locale)} className="mt-1 inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:no-underline">
                    {link.label}
                  </a>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
