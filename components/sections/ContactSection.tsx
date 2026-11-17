import Image from "next/image";
import { copy, type Locale } from "@/lib/locales";

function contactChannels(locale: Locale) {
  return [
  {
    title: copy(locale, "Konsultasi pertanian", "Farm advice", "栽培相談"),
    desc: copy(locale, "Tanyakan dosis dan cara aplikasi melalui WhatsApp.", "Ask about application rates and methods on WhatsApp.", "使用量や施用方法はWhatsAppでご相談ください。"),
    cta: copy(locale, "Konsultasi via WhatsApp", "Get advice on WhatsApp", "WhatsAppで相談"),
    href: "https://wa.me/6282221000089",
    buttonStyle: "border-tokyo bg-tokyo hover:border-black",
  },
  {
    title: copy(locale, "Kemitraan dan distributor", "Partnerships and distribution", "提携・販売代理店"),
    desc: copy(locale, "Untuk perkebunan, distributor wilayah, dan program ketahanan pangan desa.", "For plantations, regional distributors, and village food security programs.", "農園、地域の販売代理店、村落の食料安全保障事業向けです。"),
    cta: copy(locale, "Hubungi tim bisnis", "Contact our business team", "法人窓口に問い合わせ"),
    href: "https://wa.me/6285156549760",
    buttonStyle: "border-black bg-white hover:bg-tokyo",
  },
];
}

const marketplaces = [
  { name: "Tokopedia", file: "tokopedia.webp", href: "https://www.tokopedia.com/tokyo8-indonesia" },
  { name: "Shopee", file: "shopee.webp", href: "https://s.shopee.co.id/9KjgCB9FSV" },
  { name: "TikTok Shop", file: "tiktok.webp", href: "https://vt.tiktok.com/ZSpGuJrwy/?page=Mall" },
];

export default function ContactSection({ locale }: { locale: Locale }) {
  return (
    <section id="kontak" className="bg-white">
      <div className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">{copy(locale, "Kontak dan pembelian", "Contact and buying options", "お問い合わせ・ご購入")}</h2>
        <div className="mt-7 grid gap-7 md:grid-cols-[1fr_1fr_auto] lg:gap-10">
          {contactChannels(locale).map(({ title, desc, cta, href, buttonStyle }) => (
            <div key={title} className="flex flex-col border-t border-black/20 pt-4">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6">{desc}</p>
              <a href={href} target="_blank" rel="noreferrer" className={`mt-5 inline-flex min-h-12 items-center self-start rounded-sm border px-5 py-2.5 text-sm font-semibold underline-offset-4 hover:underline ${buttonStyle}`}>
                {cta}
              </a>
            </div>
          ))}
          <div id="pembelian" className="border-t border-black/20 pt-4">
            <h3 className="text-lg font-semibold">{copy(locale, "Pembelian satuan", "Retail purchase", "個人でのご購入")}</h3>
            <ul className="mt-3 flex items-center gap-3">
              {marketplaces.map(({ name, file, href }) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={copy(locale, `Beli TOKYO8 di ${name}`, `Buy TOKYO8 on ${name}`, `${name}でTOKYO8を購入`)} title={name} className="grid size-13 place-items-center rounded-lg border border-black/15 hover:border-black">
                    <Image src={`/marketplaces/${file}`} alt="" width={32} height={32} className="size-8 object-contain" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
