import Image from "next/image";
import { copy, type Locale } from "@/lib/locales";

export default function DocsGallery({ locale }: { locale: Locale }) {
  const portraits = [
  { src: "/docs/pegang-padi.webp", alt: copy(locale, "Petani memegang hasil panen padi", "Farmer holding harvested rice", "収穫した稲を手にする農家"), width: 941, height: 1672 },
  { src: "/docs/pegang-kol.webp", alt: copy(locale, "Petani memegang hasil panen kol", "Farmer holding harvested cabbage", "収穫したキャベツを手にする農家"), width: 941, height: 1672 },
];

const fieldPhotos = [
  { src: "/docs/walking.webp", alt: copy(locale, "Tim TOKYO8 berjalan di lahan pertanian", "TOKYO8 team member walking through a field", "農地を歩くTOKYO8のスタッフ"), width: 1348, height: 2400 },
  { src: "/docs/padi.webp", alt: copy(locale, "Tanaman padi di lahan pertanian", "Rice growing in a field", "水田で育つ稲"), width: 1800, height: 2400 },
];

  return (
    <section id="validasi" className="bg-white">
      <div className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">{copy(locale, "Dokumentasi lapangan", "From the field", "農業現場の写真")}</h2>
        <div className="mt-6 grid grid-cols-2 items-start gap-3 md:grid-cols-[.563fr_.563fr_.562fr_.75fr] md:gap-4">
          {portraits.map(({ src, alt, width, height }) => (
            <Image key={src} src={src} alt={alt} width={width} height={height} sizes="(min-width: 768px) 24vw, 50vw" className="h-auto w-full" />
          ))}
          <div className="col-span-2 grid grid-cols-[.562fr_.75fr] items-start gap-3 md:contents">
            {fieldPhotos.map(({ src, alt, width, height }) => (
              <Image key={src} src={src} alt={alt} width={width} height={height} sizes="(min-width: 768px) 31vw, 58vw" className="h-auto w-full" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
