import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import { Award, Building2, Factory, Globe, MapPin, Microbe, Sprout } from "@/components/ui/icons";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Company Profile",
  description:
    "Profil PT Tokyo Delapan Indonesia, penyedia solusi pertanian biologis berteknologi Jepang.",
  alternates: { canonical: "/company-profile" },
  openGraph: {
    title: "Company Profile — TOKYO8",
    description: "Mengenal visi, misi, solusi, sertifikasi, dan komitmen pertanian biologis TOKYO8 Indonesia.",
    url: "/company-profile",
  },
};

const companyDetails = [
  ["Nama resmi", "PT Tokyo Delapan Indonesia"],
  ["Kantor pusat", "Alamanda Tower Lantai 2, Cilandak, Jakarta Selatan"],
  ["Telepon", "08222-10000-89"],
  ["Email", "tokyodelapan@gmail.com"],
];

const partners = [
  { name: "NIO — Mega Inovasi Organik", src: "/partners/nio.png", width: 708, height: 282 },
  { name: "Trubus — Sentra Bibit Tanaman & Sarana Pertanian", src: "/partners/trubus.png", width: 447, height: 447 },
  { name: "CAN", src: "/partners/can.png", width: 422, height: 473 },
  { name: "Elevam", src: "/partners/elevam.png", width: 447, height: 447 },
  { name: "Kementerian Desa dan Pembangunan Daerah Tertinggal", src: "/partners/kemendes-pdt.png", width: 447, height: 447 },
];

export default function CompanyProfilePage() {
  return (
    <main className="min-h-screen bg-earth-50">
      <Nav />

      <section className="relative isolate overflow-hidden bg-ink">
        <div className="absolute inset-0 opacity-45">
          <Image
            src="/docs/walking.jpg"
            alt=""
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-azure-900/60" />
        <div className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-azure-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-36 lg:px-10 lg:pb-28 lg:pt-44">
          <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3.5 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-white/85 backdrop-blur-md">
            <Building2 size={14} />
            Company Profile
          </span>
          <h1 className="mt-7 max-w-3xl text-[2.8rem] font-semibold leading-[1.03] text-white sm:text-[3.7rem] lg:text-[4.7rem]">
            Menumbuhkan masa depan pertanian dari dalam tanah.
          </h1>
          <p className="mt-7 max-w-2xl text-[1.05rem] leading-8 text-white/75 sm:text-[1.13rem]">
            TOKYO8 Indonesia menghadirkan teknologi mikroba Jepang untuk membangun ekosistem tanah yang lebih hidup, produktif, dan berkelanjutan.
          </p>

          <div className="mt-12 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-7 border-t border-white/15 pt-8 sm:grid-cols-3">
            {[
              ["±1.500", "Strain mikroba"],
              ["30–40%", "Potensi efisiensi pupuk kimia"],
              ["JAS", "Sertifikasi Organik"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-[1.65rem] font-semibold leading-none text-white">{value}</p>
                <p className="mt-2 text-[0.7rem] font-medium uppercase tracking-[0.08em] text-white/60">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-ink/[0.07] bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-10 lg:py-24">
          <div>
            <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-azure-700">Arah perusahaan</p>
            <h2 className="mt-4 text-[2rem] font-semibold leading-tight text-ink sm:text-[2.55rem]">Pertanian yang pulih bersama alam.</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <article className="rounded-lg bg-earth-100 p-7 ring-1 ring-ink/[0.06]">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-azure-500/15 text-azure-700"><Sprout size={20} /></span>
              <h3 className="mt-6 text-[1.15rem] font-semibold text-ink">Visi</h3>
              <p className="mt-3 text-[0.95rem] leading-7 text-ink/65">
                Menjadi perusahaan pertanian biologis terdepan yang memajukan pertanian berkelanjutan melalui pemulihan ekosistem tanah dengan teknologi mikroba.
              </p>
            </article>
            <article className="rounded-lg bg-earth-100 p-7 ring-1 ring-ink/[0.06]">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-azure-500/15 text-azure-700"><Microbe size={20} /></span>
              <h3 className="mt-6 text-[1.15rem] font-semibold text-ink">Misi</h3>
              <p className="mt-3 text-[0.95rem] leading-7 text-ink/65">
                Menyediakan solusi mikroba yang mudah diakses dan berbasis sains untuk meningkatkan aktivitas biologis tanah, perkembangan tanaman, serta efisiensi nutrisi.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/[0.07] bg-earth-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-28">
          <div>
            <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-azure-700">Business · About Us</p>
            <h2 className="mt-4 max-w-2xl text-[2rem] font-semibold leading-tight text-ink sm:text-[2.7rem]">Berakar dari Jepang, bertumbuh untuk pertanian Indonesia.</h2>
          </div>
          <div className="max-w-2xl text-[1rem] leading-8 text-ink/65">
            <p>
              TOKYO8 GLOBAL didirikan oleh perusahaan induk kami, Taiyo Yuka Co. Sejak berdiri pada 1963, Taiyo Yuka berkomitmen pada daur ulang sumber daya dan upcycling melalui teknologi yang menjawab kebutuhan masyarakat.
            </p>
            <p className="mt-5">
              Berlandaskan visi pendiri, bisnis grup telah bergerak menuju berbagai tujuan pembangunan berkelanjutan bahkan sebelum SDGs diperkenalkan. TOKYO8 merupakan salah satu wujud komitmen tersebut: inovasi upcycling yang membawa teknologi mikroba Jepang ke sektor pertanian.
            </p>
            <p className="mt-5">
              Melalui TOKYO8, kami mengambil bagian dalam tantangan global untuk mengurangi kemiskinan—SDG 1: <em>No Poverty</em>—dengan mendorong solusi pertanian yang lebih produktif, efisien, dan berkelanjutan.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-earth-50">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1fr_0.9fr] lg:px-10 lg:py-28">
          <div>
            <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-azure-700">Pendekatan & dampak</p>
            <h2 className="mt-4 max-w-2xl text-[2rem] font-semibold leading-tight text-ink sm:text-[2.7rem]">Mengaktifkan potensi biologis di bawah permukaan.</h2>
            <p className="mt-6 max-w-2xl text-[1rem] leading-8 text-ink/65">
              TOKYO8 Indonesia menghadirkan pupuk hayati dan biostimulan berteknologi Jepang yang mengandung ±1.500 strain mikroba. Solusi ini membantu mengaktifkan ekosistem tanah dan perakaran dari dalam.
            </p>
            <p className="mt-5 max-w-2xl text-[1rem] leading-8 text-ink/65">
              Di lapangan, teknologi TOKYO8 terbukti mendukung efisiensi penggunaan pupuk kimia hingga 30–40%, memperbaiki struktur tanah, dan membangun ketahanan jangka panjang untuk hortikultura hingga perkebunan kelapa sawit di Indonesia.
            </p>
          </div>
          <div className="relative min-h-80 overflow-hidden rounded-lg bg-ink shadow-2xl shadow-ink/15">
            <Image
              src="/docs/nuang-mikroba.jpg"
              alt="Aplikasi konsentrat mikroba TOKYO8 di lahan"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.13em] text-azure-200">Teknologi mikroba Jepang</p>
              <p className="mt-2 text-[1.1rem] font-medium leading-7">Untuk tanah yang lebih aktif, tanaman yang lebih tangguh.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/[0.07] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-azure-700">Profil perusahaan</p>
            <h2 className="mt-4 text-[2rem] font-semibold leading-tight text-ink sm:text-[2.7rem]">PT Tokyo Delapan Indonesia</h2>
          </div>

          <dl className="mt-12 grid overflow-hidden rounded-lg border border-ink/[0.08] sm:grid-cols-2">
            {companyDetails.map(([label, value], index) => (
              <div key={label} className={`p-6 ${index % 2 === 0 ? "sm:border-r sm:border-ink/[0.08]" : ""} ${index < 4 ? "border-b border-ink/[0.08]" : ""}`}>
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-ink/45">{label}</dt>
                <dd className="mt-2 text-[0.98rem] font-medium leading-7 text-ink/80">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:px-10 lg:py-28">
          <div>
            <span className="grid h-11 w-11 place-items-center rounded-md bg-azure-500/15 text-azure-200"><Factory size={22} /></span>
            <p className="mt-7 text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-azure-200">Kegiatan usaha</p>
            <h2 className="mt-4 text-[2rem] font-semibold leading-tight sm:text-[2.65rem]">Solusi biologis yang siap diterapkan.</h2>
          </div>
          <p className="self-end text-[1.05rem] leading-9 text-white/72">
            Distribusi dan penjualan pupuk hayati atau konsentrat mikroba siap pakai untuk lahan dan perkebunan, serta penyewaan Pabrik Portabel (Local Cultivation Unit / LCU) untuk produksi pupuk mandiri dalam skala besar bagi B2B dan koperasi.
          </p>
        </div>
      </section>

      <section className="border-b border-ink/[0.07] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-azure-700">Kemitraan</p>
            <h2 className="mt-4 text-[2rem] font-semibold leading-tight text-ink sm:text-[2.7rem]">Mitra yang bertumbuh bersama kami.</h2>
            <p className="mt-5 text-[1rem] leading-8 text-ink/60">TOKYO8 Indonesia bekerja sama dengan organisasi dan pelaku pertanian untuk memperluas penerapan solusi biologis di Indonesia.</p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden border border-ink/[0.08] bg-ink/[0.08] sm:grid-cols-3 lg:grid-cols-5">
            {partners.map((partner) => (
              <figure key={partner.name} className="flex min-h-36 items-center justify-center bg-white p-5 sm:min-h-40 sm:p-6">
                <Image
                  src={partner.src}
                  alt={partner.name}
                  width={partner.width}
                  height={partner.height}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="max-h-20 max-w-full object-contain"
                  style={{ height: "auto", width: "auto" }}
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-earth-50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="max-w-xl">
            <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-azure-700">Sertifikasi</p>
            <div className="mt-6 flex items-center gap-5 rounded-lg border border-azure-200 bg-white p-7 shadow-sm">
              <span className="grid h-13 w-13 place-items-center rounded-full bg-azure-500/15 text-azure-700"><Award size={25} /></span>
              <div>
                <h2 className="text-[1.35rem] font-semibold text-ink">JAS Organik</h2>
                <p className="mt-1 text-[0.94rem] leading-6 text-ink/60">Komitmen terhadap standar pertanian organik.</p>
              </div>
            </div>

            <div className="mt-12">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-azure-700">Akses</p>
              <div className="mt-5 flex gap-4 rounded-lg bg-white p-7 ring-1 ring-ink/[0.07]">
                <span className="mt-0.5 text-azure-700"><MapPin size={22} /></span>
                <div>
                  <h2 className="font-semibold text-ink">Kantor pusat</h2>
                  <address className="mt-2 not-italic text-[0.96rem] leading-7 text-ink/65">Alamanda Tower Lantai 2,<br />Cilandak, Jakarta Selatan</address>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-azure-600">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-14 lg:flex-row lg:items-center lg:px-10">
          <div>
            <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-white/65">Mari bertumbuh bersama</p>
            <h2 className="mt-3 text-[1.8rem] font-semibold leading-tight text-white sm:text-[2.25rem]">Bicarakan kebutuhan pertanian Anda.</h2>
          </div>
          <Link href="/#kontak" className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-[0.94rem] font-semibold text-azure-800 transition-colors hover:bg-azure-50">
            Hubungi TOKYO8
            <Globe size={17} />
          </Link>
        </div>
      </section>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "PT Tokyo Delapan Indonesia",
            url: absoluteUrl("/company-profile"),
            address: {
              "@type": "PostalAddress",
              streetAddress: "Alamanda Tower 2nd Floor, Cilandak",
              addressLocality: "Jakarta Selatan",
              addressCountry: "ID",
            },
            telephone: "08222-10000-89",
            email: "tokyodelapan@gmail.com",
            parentOrganization: {
              "@type": "Organization",
              name: "Taiyo Yuka Co.",
            },
          }),
        }}
      />
    </main>
  );
}
