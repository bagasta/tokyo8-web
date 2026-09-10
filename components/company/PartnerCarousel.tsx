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
    <div aria-label="Mitra TOKYO8 Indonesia" className="partner-logo-marquee mt-12 overflow-hidden">
      <div className="partner-logo-track flex w-max">
        {[false, true].map((duplicate) => (
          <div key={String(duplicate)} aria-hidden={duplicate} className="flex shrink-0">
            {partners.map((partner) => (
              <figure
                key={`${duplicate}-${partner.name}`}
                className="flex h-32 w-[45vw] shrink-0 items-center justify-center px-7 sm:h-36 sm:w-[28vw] sm:px-9 lg:h-40 lg:w-[min(20vw,15.5rem)] lg:px-10"
              >
                <Image
                  src={partner.src}
                  alt={duplicate ? "" : partner.name}
                  width={partner.width}
                  height={partner.height}
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 28vw, 20vw"
                  className="max-h-18 max-w-full object-contain sm:max-h-20 lg:max-h-24"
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
