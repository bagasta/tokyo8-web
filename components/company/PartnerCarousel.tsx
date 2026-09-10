import Image from "next/image";

const partners = [
  { name: "NIO — Mega Inovasi Organik", src: "/partners/nio.png", width: 708, height: 282 },
  { name: "Trubus — Sentra Bibit Tanaman & Sarana Pertanian", src: "/partners/trubus.png", width: 447, height: 447, emphasis: true },
  { name: "CAN", src: "/partners/can.png", width: 422, height: 473 },
  { name: "Elevam", src: "/partners/elevam.png", width: 447, height: 447 },
  { name: "Kementerian Desa dan Pembangunan Daerah Tertinggal", src: "/partners/kemendes-pdt.png", width: 447, height: 447 },
];

export default function PartnerCarousel() {
  return (
    <div aria-label="Mitra TOKYO8 Indonesia" className="mt-12 overflow-hidden border border-ink/[0.08]">
      <div className="partner-marquee-track flex w-max">
        {[false, true].map((duplicate) => (
          <div key={String(duplicate)} aria-hidden={duplicate} className="flex shrink-0">
            {partners.map((partner) => (
              <figure key={`${duplicate}-${partner.name}`} className="flex h-36 w-[min(72vw,17rem)] shrink-0 items-center justify-center overflow-hidden border-r border-ink/[0.08] bg-white p-6 sm:h-40 sm:w-60 lg:w-64">
                <Image
                  src={partner.src}
                  alt={duplicate ? "" : partner.name}
                  width={partner.width}
                  height={partner.height}
                  sizes="(max-width: 640px) 72vw, (max-width: 1024px) 15rem, 16rem"
                  className={"max-h-20 max-w-full object-contain " + (partner.emphasis ? "scale-[2.25]" : "")}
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
