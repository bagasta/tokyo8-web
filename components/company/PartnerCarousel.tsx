import Image from "next/image";

const partners = [
  { name: "NIO — Mega Inovasi Organik", src: "/partners/nio.png", width: 708, height: 282 },
  { name: "Trubus — Sentra Bibit Tanaman & Sarana Pertanian", src: "/partners/trubus.webp", width: 421, height: 164 },
  { name: "CAN", src: "/partners/can.png", width: 422, height: 473 },
  { name: "Elevam", src: "/partners/elevam.png", width: 447, height: 447 },
  { name: "Kementerian Desa dan Pembangunan Daerah Tertinggal", src: "/partners/kemendes-pdt.png", width: 447, height: 447 },
];

export default function PartnerCarousel() {
  return (
    <div aria-label="Mitra TOKYO8 Indonesia" className="mt-12 overflow-hidden rounded-lg border border-ink/[0.08] bg-white">
      <div className="partner-logo-track flex w-max motion-reduce:transform-none">
        {[false, true].map((duplicate) => (
          <div key={String(duplicate)} aria-hidden={duplicate} className="flex shrink-0">
            {partners.map((partner) => (
              <figure
                key={`${duplicate}-${partner.name}`}
                className="flex h-36 w-[min(72vw,17rem)] shrink-0 items-center justify-center border-r border-ink/[0.08] p-7 sm:h-40 sm:w-[min(33.333vw,15.5rem)] lg:h-44 lg:w-[min(20vw,15.5rem)]"
              >
                <Image
                  src={partner.src}
                  alt={duplicate ? "" : partner.name}
                  width={partner.width}
                  height={partner.height}
                  sizes="(max-width: 640px) 72vw, (max-width: 1024px) 33vw, 20vw"
                  className="max-h-20 max-w-full object-contain sm:max-h-24"
                  style={{ height: "auto", width: "auto" }}
                />
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
