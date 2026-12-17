import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { categories } from "@/data/categories";
import { content } from "@/content";
import type { Locale } from "@/data/types";
import { ShippingMap } from "@/components/ShippingMap";
import { site } from "@/lib/site";

const pay = [["mastercard", "Mastercard", 136, 96], ["visa", "Visa", 140, 96], ["amex", "American Express", 136, 98], ["discover", "Discover", 138, 98], ["westernunion", "Western Union", 228, 120], ["moneygram", "MoneyGram", 286, 88], ["attijariwafa", "Attijariwafa bank", 452, 148], ["wise", "Wise", 390, 106]] as const;
const ship = [["fedex", "FedEx", 338, 108], ["ups", "UPS", 186, 214], ["dhl", "DHL", 290, 152], ["ems", "EMS", 252, 92], ["aramex", "Aramex", 270, 122], ["tnt", "TNT", 264, 110], ["chronopost", "Chronopost", 476, 120]] as const;

function Tiles({ items, dir, bg, label }: { items: readonly (readonly [string, string, number, number])[]; dir: string; bg: string; label: string }) {
  return (
    <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label={label}>
      {items.map(([id, name, w, h]) => <li key={id} className="flex h-[4.5rem] items-center justify-center overflow-hidden rounded-xl px-3 py-2" style={{ background: bg }}><Image src={`/images/${dir}/${id}.webp`} alt={name} width={w} height={h} className="h-auto max-h-full w-auto max-w-full object-contain" /></li>)}
    </ul>
  );
}

export function Footer() {
  const t = useTranslations(); const locale = useLocale() as Locale; const c = content[locale].categories;
  const col = "space-y-2.5 mt-4"; const a = "hover:underline underline-offset-4";
  return (
    <footer className="on-dark bg-espresso text-ivory">
      <div className="wrap pt-16">
        <div className="grid items-center gap-8 rounded-[28px] bg-black/25 p-6 lg:grid-cols-[1fr_1.7fr] lg:gap-12 lg:p-10">
          <div><h2 className="h-lg">{t("ship.title")}</h2><p className="mt-4 text-lg text-mint">{t("ship.text")}</p></div>
          <ShippingMap />
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <section className="rounded-[28px] bg-black/25 p-6 lg:p-8"><h2 className="text-2xl font-bold text-botanical">{t("ship.pay")}</h2><Tiles items={pay} dir="pay" bg="#ffffff" label={t("ship.pay")} /></section>
          <section className="rounded-[28px] bg-black/25 p-6 lg:p-8"><h2 className="text-2xl font-bold text-botanical">{t("ship.logistics")}</h2><Tiles items={ship} dir="ship" bg="#101725" label={t("ship.logistics")} /></section>
        </div>
        <p className="mt-4 text-base text-sand">{t("ship.note")}</p>
      </div>
      <div className="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div><Link href="/" aria-label="Moroccan Hair Products" dir="ltr"><Image src="/images/mhp-logo.webp" alt="Moroccan Hair Products" width={720} height={365} className="h-auto w-64" /></Link><p className="sr-only" dir="ltr">Moroccan Hair Products</p><p className="mt-4 max-w-xs text-sand">{t("footer.operated")}</p></div>
        <div><h2 className="font-semibold">{t("footer.range")}</h2><ul className={col}>{categories.map((k) => <li key={k.id}><Link className={a} href={{ pathname: "/collections/[slug]", params: { slug: k.slug[locale] } }}>{c[k.id].name}</Link></li>)}</ul></div>
        <div><h2 className="font-semibold">{t("footer.buy")}</h2><ul className={col}>
          <li><Link className={a} href="/products">{t("nav.products")}</Link></li><li><Link className={a} href="/wholesale">{t("nav.wholesale")}</Link></li><li><Link className={a} href="/private-label">{t("nav.privateLabel")}</Link></li><li><Link className={a} href="/quality">{t("nav.quality")}</Link></li>
          {locale === "en" && <><li><Link className={a} href="/benefits">{t("nav.benefits")}</Link></li><li><Link className={a} href="/solutions">{t("nav.solutions")}</Link></li><li><Link className={a} href="/blog">{t("nav.blog")}</Link></li></>}
          <li><Link className={a} href="/faq">{t("nav.faq")}</Link></li></ul></div>
        <div><h2 className="font-semibold">{t("footer.talk")}</h2><ul className={col}>
          <li><a className={a} href={`mailto:${site.email}`} dir="ltr">{site.email}</a></li><li><a className={a} href={site.whatsapp} dir="ltr">WhatsApp {site.phone}</a></li>
          <li><Link className={a} href="/about">{t("nav.about")}</Link></li><li><Link className={a} href="/contact">{t("nav.contact")}</Link></li></ul></div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-4 border-t border-white/20 py-6 text-base text-sand">
        <p className="max-w-2xl">{t("footer.note")}</p>
        <p className="flex gap-5"><Link className={a} href="/privacy-policy">{t("nav.privacy")}</Link><Link className={a} href="/terms">{t("nav.terms")}</Link></p>
      </div>
    </footer>
  );
}
