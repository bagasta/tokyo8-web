import Image from "next/image";

const photos = [
  { src: "/docs/pegang-padi.png", alt: "Petani memegang padi — hasil dengan TOKYO8", caption: "Hasil Panen" },
  { src: "/docs/nuang-mikroba.jpg", alt: "Proses inokulasi mikroba ke tanah", caption: "Aplikasi Lapangan" },
  { src: "/docs/pegang-kol.png", alt: "Hasil panen kol dengan biostimulan mikroba", caption: "Panen Kol" },
  { src: "/docs/walking.jpg", alt: "Kunjungan lapangan tim TOKYO8", caption: "Kunjungan Lapangan" },
  { src: "/docs/padi.jpg", alt: "Lahan padi yang didukung TOKYO8", caption: "Lahan Padi" },
];

export default function DocsGallery() {
  return (
    <section className="border-t border-ink/[0.06] bg-earth-50">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">

        <div className="text-center max-w-lg mx-auto mb-14">
          <h2 className="text-[2.2rem] font-semibold leading-[1.1] text-ink sm:text-[3rem]">
            Di lapangan,<br />setiap hari.
          </h2>
          <p className="mt-5 text-[1rem] leading-7 text-ink/60">
            Dokumentasi nyata dari petani dan lahan yang menggunakan TOKYO8.
          </p>
        </div>

        {/* Desktop: asymmetric grid */}
        <div className="hidden md:grid grid-cols-3 grid-rows-2 gap-3 h-[560px]">
          <div className="group relative row-span-2 cursor-pointer overflow-hidden rounded-lg">
            <Image src="/docs/pegang-padi.png" alt="Petani memegang padi" fill
              sizes="(max-width: 768px) 80vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-md bg-ink/40 px-3 py-1.5 text-[0.74rem] font-medium uppercase text-white/85 backdrop-blur-sm">Hasil Panen</span>
          </div>

          <div className="group relative cursor-pointer overflow-hidden rounded-lg">
            <Image src="/docs/nuang-mikroba.jpg" alt="Aplikasi mikroba di lapangan" fill
              sizes="(max-width: 768px) 80vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-md bg-ink/40 px-3 py-1.5 text-[0.74rem] font-medium uppercase text-white/85 backdrop-blur-sm">Aplikasi Lapangan</span>
          </div>

          <div className="group relative cursor-pointer overflow-hidden rounded-lg">
            <Image src="/docs/pegang-kol.png" alt="Panen kol" fill
              sizes="(max-width: 768px) 80vw, 33vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-md bg-ink/40 px-3 py-1.5 text-[0.74rem] font-medium uppercase text-white/85 backdrop-blur-sm">Panen Kol</span>
          </div>

          <div className="group relative cursor-pointer overflow-hidden rounded-lg">
            <Image src="/docs/walking.jpg" alt="Kunjungan lapangan" fill
              sizes="(max-width: 768px) 80vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-md bg-ink/40 px-3 py-1.5 text-[0.74rem] font-medium uppercase text-white/85 backdrop-blur-sm">Kunjungan Lapangan</span>
          </div>

          <div className="group relative cursor-pointer overflow-hidden rounded-lg">
            <Image src="/docs/padi.jpg" alt="Lahan padi" fill
              sizes="(max-width: 768px) 80vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-md bg-ink/40 px-3 py-1.5 text-[0.74rem] font-medium uppercase text-white/85 backdrop-blur-sm">Lahan Padi</span>
          </div>
        </div>

        {/* Mobile: horizontal scroll */}
        <div className="md:hidden flex gap-3 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {photos.map((p) => (
            <div key={p.src} className="relative h-72 w-64 shrink-0 overflow-hidden rounded-lg">
              <Image src={p.src} alt={p.alt} fill sizes="80vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 rounded-md bg-ink/40 px-3 py-1.5 text-[0.74rem] font-medium uppercase text-white/85 backdrop-blur-sm">{p.caption}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
