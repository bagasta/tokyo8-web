import { Bot, Building2, Store, MessageCircle, ArrowRight, ExternalLink, Calendar } from "@/components/ui/icons";

const channels = [
  {
    icon: <Bot size={20} />,
    accent: "bg-[#25D366]",
    title: "Konsultasi AI Gratis",
    desc: "Rekomendasi dosis dan solusi tanaman instan via WhatsApp — 24/7.",
    cta: "Mulai Chat",
    ctaIcon: <MessageCircle size={15} />,
    ctaColor: "bg-[#25D366] hover:bg-[#20bd5a] text-white",
    href: "https://wa.me/6282221000089",
  },
  {
    icon: <Building2 size={20} />,
    accent: "bg-azure-700",
    title: "Kemitraan & Distributor",
    desc: "Untuk perkebunan, distributor wilayah, dan program ketahanan pangan desa.",
    cta: "Hubungi Tim Bisnis",
    ctaIcon: <ArrowRight size={15} />,
    ctaColor: "bg-azure-700 hover:bg-azure-600 text-white",
    href: "https://wa.me/6285156549760",
  },
  {
    icon: <Store size={20} />,
    accent: "bg-earth-700",
    title: "Pembelian Eceran",
    desc: "Pesan langsung secara online di Tokopedia.",
    cta: "Beli di Tokopedia",
    ctaIcon: <ExternalLink size={15} />,
    ctaColor: "bg-earth-700 hover:bg-earth-500 text-white",
    href: "https://www.tokopedia.com/tokyo8-indonesia",
  },
];

export default function ContactSection() {
  return (
    <section id="kontak" className="relative border-t border-ink/[0.06] bg-white">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">

        <div className="text-center max-w-lg mx-auto">
          <h2 className="text-[2.2rem] font-semibold leading-[1.1] text-ink sm:text-[3rem]">
            Siap memulai?
          </h2>
          <p className="mt-5 text-[1rem] leading-7 text-ink/60">
            Pilih cara yang paling sesuai untuk Anda.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-4 md:grid-cols-3">
          {channels.map((ch) => (
            <div
              key={ch.title}
              className="flex flex-col rounded-lg bg-earth-50 p-7 ring-1 ring-ink/[0.07] transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-lg hover:shadow-ink/[0.05] hover:ring-azure-200"
            >
              <span className={"mb-5 grid h-11 w-11 place-items-center rounded-md text-white " + ch.accent}>
                {ch.icon}
              </span>
              <h3 className="text-[1rem] font-semibold text-ink">{ch.title}</h3>
              <p className="mt-2 flex-1 text-[0.88rem] leading-6 text-ink/60">{ch.desc}</p>
              <a
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                className={"mt-5 inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-[0.85rem] font-semibold transition-colors " + ch.ctaColor}
              >
                {ch.ctaIcon}
                {ch.cta}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* CTA bar */}
      <div className="relative overflow-hidden bg-ink">
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{ backgroundImage: "url(/mikroba-bg.png)", backgroundSize: "520px", backgroundRepeat: "repeat" }}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-azure-400/70 to-transparent" />

        <div className="relative mx-auto flex max-w-7xl flex-col gap-7 px-6 py-9 md:flex-row md:items-center md:justify-between lg:px-10">
          <div className="max-w-2xl">
            <div className="mb-3 h-1 w-14 rounded-full bg-azure-500" />
            <p className="text-[1.35rem] font-semibold leading-tight text-white sm:text-[1.55rem]">
              Siap membangun ketahanan pertanian bersama?
            </p>
            <p className="mt-2 max-w-xl text-[0.94rem] leading-6 text-white/62">
              Diskusikan kebutuhan lahan, distribusi wilayah, atau rencana produksi mandiri bersama tim TOKYO8.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <a
              href="#"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-azure-500 px-6 text-[0.92rem] font-semibold text-ink shadow-lg shadow-azure-500/20 transition-all hover:bg-azure-300"
            >
              <Calendar size={16} />
              Jadwalkan Konsultasi
            </a>
            <a
              href="#"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 text-[0.92rem] font-semibold text-white ring-1 ring-white/22 transition-all hover:bg-white/10 hover:ring-azure-300/55"
            >
              Kemitraan B2B
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
