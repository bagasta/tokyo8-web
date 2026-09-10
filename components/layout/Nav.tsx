"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import AiAccessMenu from "@/components/ai/AiAccessMenu";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header className={
      "fixed top-0 left-0 right-0 z-30 transition-all duration-300 " +
      (scrolled
        ? "bg-earth-50/95 backdrop-blur-xl border-b border-ink/[0.08] shadow-sm shadow-ink/[0.03]"
        : "bg-transparent")
    }>
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-6 lg:px-10">

        <Link href="/" className="flex items-center">
          {scrolled ? (
            <Image
              src="/logo-horizontal.svg"
              alt="TOKYO8"
              width={148}
              height={40}
              className=""
              style={{ height: "2.35rem", width: "auto" }}
              priority
            />
	          ) : (
            <Image
              src="/logo-horizontal.svg"
              alt="TOKYO8"
              width={136}
              height={40}
              className="brightness-0 invert"
              style={{ height: "2.15rem", width: "auto" }}
              priority
            />
          )}
        </Link>

        <nav className="hidden items-center gap-7 text-[0.86rem] font-medium md:flex">
          {[
            { label: "Solusi", href: "/#solusi" },
            { label: "Cara Kerja", href: "/#cara-kerja" },
            { label: "Bukti Lapangan", href: "/#validasi" },
            { label: "Efisiensi", href: "/#ekonomi" },
            { label: "Kemitraan", href: "/#kontak" },
            { label: "Profil Perusahaan", href: "/company-profile" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={
                "transition-colors " +
                (scrolled ? "text-ink/60 hover:text-azure-700" : "text-white/72 hover:text-white")
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <AiAccessMenu scrolled={scrolled} />
          <Link
            href="/#kontak"
            className={
              "hidden h-10 items-center rounded-md px-5 text-sm font-semibold transition-all lg:inline-flex " +
              (scrolled
                ? "bg-ink text-white hover:bg-azure-800"
                : "bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm hover:bg-white/25")
            }
          >
            Hubungi Kami
          </Link>
        </div>
      </div>
    </header>
  );
}
