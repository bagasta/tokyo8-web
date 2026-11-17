import Image from "next/image";
import { copy, type Locale } from "@/lib/locales";

const partners = [
  { name: "Mega Inovasi Organik", file: "nio.webp", width: 708, height: 282 },
  { name: "Trubus", file: "trubus.webp", width: 421, height: 164 },
  { name: "CAN", file: "can.webp", width: 422, height: 473 },
  { name: "Elevarm", file: "elevam.webp", width: 447, height: 447 },
  { name: "Kementerian Desa dan Pembangunan Daerah Tertinggal", file: "kemendes-pdt.webp", width: 447, height: 447 },
] as const;

function LogoList({ copy = false }: { copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined} className={copy ? "partner-list partner-copy" : "partner-list"}>
      {partners.map(({ name, file, width, height }) => (
        <li key={file} className="flex h-14 min-w-0 justify-center sm:h-16">
          <Image src={`/partners/${file}`} alt={copy ? "" : name} width={width} height={height} sizes="160px" className="h-full w-auto max-w-full object-contain" />
        </li>
      ))}
    </ul>
  );
}

export default function PartnerLogos({ variant, locale }: { variant: "home" | "profile"; locale: Locale }) {
  const isHome = variant === "home";

  return (
    <section aria-labelledby="mitra" className="border-t border-black/15">
      <div className={isHome ? "mx-auto w-full max-w-7xl px-6 py-8 lg:px-10 lg:py-10" : "py-5 sm:py-7"}>
        <h2 id="mitra" className={isHome ? "text-2xl font-semibold tracking-tight sm:text-3xl" : "text-base font-semibold"}>
          {copy(locale, "Mitra TOKYO8", "TOKYO8 partners", "TOKYO8のパートナー")}
        </h2>
        <div className={isHome ? "partner-marquee mt-5 sm:mt-7" : "partner-marquee partner-marquee-mobile mt-4"}>
          <div className="partner-track">
            <LogoList />
            <LogoList copy />
          </div>
        </div>
      </div>
    </section>
  );
}
