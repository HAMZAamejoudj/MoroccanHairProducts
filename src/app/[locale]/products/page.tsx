import { getTranslations, setRequestLocale } from "next-intl/server";
import { content } from "@/content";
import { categories } from "@/data/categories";
import type { Locale, StepId } from "@/data/types";
import { Catalog } from "@/components/Catalog";
import { JsonLd, PageHero, Sections } from "@/components/ui";
import { lite } from "@/lib/catalog";
import { breadcrumb, meta, url } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale }>; searchParams: Promise<{ step?: string }> };
export async function generateMetadata({ params }: P) { const { locale } = await params; const c = content[locale].pages.products!; return meta({ locale, path: "/products", title: c.metaTitle, description: c.metaDescription }); }
export default async function Products({ params, searchParams }: P) {
  const { locale } = await params; setRequestLocale(locale); const { step } = await searchParams; const t = await getTranslations(); const c = content[locale].pages.products!;
  const s = ["cleanse", "condition", "mask", "finish", "colour"].includes(step ?? "") ? (step as StepId) : undefined;
  return (<><JsonLd data={breadcrumb([[t("nav.home"), url(locale, "/")], [c.title, url(locale, "/products")]])} />
    <PageHero crumbs={[{ label: t("nav.home"), href: "/" }, { label: c.title }]} title={c.title} intro={c.intro} />
    <div className="wrap pb-20 pt-12">
      <Catalog key={s ?? "all"} items={lite(locale)} cats={categories.map((k) => ({ id: k.id, name: content[locale].categories[k.id].name }))} initialStep={s} /></div>
    <div className="bg-white"><div className="wrap max-w-5xl py-20"><Sections sections={c.sections} art /></div></div></>);
}
