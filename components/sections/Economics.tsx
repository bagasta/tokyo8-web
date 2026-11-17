import Link from "next/link";
import { copy, localPath, type Locale } from "@/lib/locales";

export default function Economics({ locale }: { locale: Locale }) {
  return (
    <section id="ekonomi" className="border-y border-black/15 bg-white">
      <div className="mx-auto w-full max-w-7xl px-6 py-9 lg:px-10">
        <div className="border-l-4 border-tokyo pl-5 sm:pl-7">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{copy(locale, "Efisiensi pemupukan", "More efficient fertilization", "施肥の効率化")}</h2>
          <p className="mt-3 max-w-3xl leading-7">
            {copy(locale, "TOKYO8 digunakan bersama pupuk makro seperti NPK dan urea untuk membantu akar menyerap nutrisi.", "Use TOKYO8 alongside fertilizers such as NPK and urea to support nutrient uptake by plant roots.", "TOKYO8はNPK肥料や尿素などと併用し、根からの養分吸収をサポートします。")}
          </p>
          <Link href={localPath("/ai/efisiensi/serapan-pupuk", locale)} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 hover:no-underline">
            {copy(locale, "Baca cara TOKYO8 mendukung serapan pupuk", "How TOKYO8 supports nutrient uptake", "養分吸収を支える仕組みを読む")}
          </Link>
        </div>
      </div>
    </section>
  );
}
