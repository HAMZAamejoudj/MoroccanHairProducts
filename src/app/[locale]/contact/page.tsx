import { getTranslations, setRequestLocale } from "next-intl/server";
import { content } from "@/content";
import type { Locale } from "@/data/types";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHero } from "@/components/ui";
import { lite } from "@/lib/catalog";
import { meta } from "@/lib/seo";
import { site } from "@/lib/site";
type P = { params: Promise<{ locale: Locale }>; searchParams: Promise<{ purpose?: string }> };
export async function generateMetadata({ params }: P) { const { locale } = await params; const c = content[locale].pages.contact!; return meta({ locale, path: "/contact", title: c.metaTitle, description: c.metaDescription }); }
export default async function Page({ params, searchParams }: P) {
  const { locale } = await params; setRequestLocale(locale); const { purpose } = await searchParams; const t = await getTranslations(); const c = content[locale].pages.contact!; const q = content[locale].pages.quote!;
  return (<><PageHero crumbs={[{ label: t("nav.home"), href: "/" }, { label: c.title }]} title={c.title} intro={[c.intro, q.intro]}><p className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-lg"><a className="tlink" href={`mailto:${site.email}`} dir="ltr">{site.email}</a><a className="tlink" href={site.whatsapp} dir="ltr">WhatsApp {site.phone}</a></p></PageHero>
    <div className="wrap pb-24 pt-14"><InquiryForm key={purpose} items={lite(locale)} withList purpose={purpose} /></div></>);
}
