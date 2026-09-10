import Link from "next/link";
import Image from "next/image";

const cols = [
  { h: "Produk", links: [{ label: "Cara Kerja Mikroba", href: "/#cara-kerja" }, { label: "Bukti Lapangan", href: "/#validasi" }, { label: "Sertifikasi JAS Organik", href: "/#cara-kerja" }] },
  { h: "Kemitraan", links: [{ label: "Konsultasi Agronomi", href: "/#kontak" }, { label: "Mitra B2B", href: "/#kontak" }, { label: "Distributor", href: "/#kontak" }] },
  { h: "Perusahaan", links: [{ label: "Company Profile", href: "/company-profile" }, { label: "Teknologi Jepang", href: "/#cara-kerja" }, { label: "Kontak", href: "/#kontak" }] },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/[0.08] bg-earth-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-14">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div className="max-w-xs">
            <Link href="/">
              <Image
                src="/logo-horizontal.svg"
                alt="TOKYO8"
                width={160}
                height={44}
                className=""
                style={{ height: "2.5rem", width: "auto" }}
              />
            </Link>
            <p className="mt-4 text-[0.92rem] leading-7 text-ink/60">
              Konsentrat mikroba pelindung tanaman berteknologi Jepang — mendukung tanah lebih hidup dan efisiensi nutrisi yang berkelanjutan.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <h4 className="text-[0.78rem] font-semibold uppercase text-ink/45">{c.h}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-[0.94rem] text-ink/65 transition-colors hover:text-azure-700">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink/[0.07] pt-7 sm:flex-row">
          <p className="text-[0.85rem] text-ink/45">© 2026 TOKYO8. Hak cipta dilindungi.</p>
          <div className="flex items-center gap-4">
            <a
              href="/llms.txt"
              rel="noopener noreferrer"
              aria-label="AI Documentation Index — llms.txt"
              className="inline-flex items-center gap-1.5 rounded-md bg-ink/[0.05] px-3 py-1.5 text-[0.75rem] font-medium text-ink/45 ring-1 ring-ink/[0.07] transition-all hover:bg-azure-50 hover:text-azure-700 hover:ring-azure-200"
            >
              <span>AI Index</span>
              <span className="text-ink/25">/llms.txt</span>
            </a>
            <p className="text-[0.85rem] text-ink/45">Tersertifikasi JAS Organik · Teknologi Jepang</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
