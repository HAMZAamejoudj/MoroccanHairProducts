import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { content } from "@/content";
import { articles } from "@/content/articles";
import { categories, categoryBySlug } from "@/data/categories";
import { inCategory } from "@/data/products";
import { locales, type Locale } from "@/data/types";
import { JsonLd, PageHero, ProductTile } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { breadcrumb, meta, url } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => locales.flatMap((locale) => categories.map((c) => ({ locale, slug: c.slug[locale] })));
const tail: Record<Locale, string> = { en: "from Morocco: Wholesale & Private Label", fr: "du Maroc, gros et marque privée", es: "de Marruecos, por mayor y marca blanca", ar: "من المغرب بالجملة والعلامة الخاصة" };
export async function generateMetadata({ params }: P) { const { locale, slug } = await params; const k = categoryBySlug(locale, slug); if (!k) return {}; const c = content[locale].categories[k.id]; return meta({ locale, path: "/collections/[slug]", slugs: k.slug, title: `${c.name} ${tail[locale]}`, description: c.metaDescription, image: inCategory(k.id)[0].images[0].src }); }
export default async function Collection({ params }: P) {
  const { locale, slug } = await params; setRequestLocale(locale); const k = categoryBySlug(locale, slug); if (!k) notFound();
  const t = await getTranslations(); const c = content[locale].categories[k.id]; const list = inCategory(k.id); const reads = articles.filter((a) => list.some((p) => p.articles.includes(a.slug)));
  return (<><JsonLd data={breadcrumb([[t("nav.home"), url(locale, "/")], [t("nav.products"), url(locale, "/products")], [c.name, url(locale, "/collections/[slug]", slug)]])} />
    <PageHero crumbs={[{ label: t("nav.home"), href: "/" }, { label: t("nav.products"), href: "/products" }, { label: c.name }]} title={c.name} intro={c.intro} />
    <div className="wrap pb-16 pt-14">
      <div className={`grid gap-6 sm:grid-cols-2 ${list.length > 2 ? "lg:grid-cols-3" : "max-w-4xl"}`}>{list.map((p, i) => <ProductTile key={p.id} p={p} ratio="aspect-[4/5]" priority={i < 3} />)}</div></div>
    <div className="bg-white"><div className="wrap grid gap-12 py-20 lg:grid-cols-[1.6fr_1fr]"><div className="space-y-5 text-lg">{c.body.map((p) => <p key={p} className="measure">{p}</p>)}</div>
      <div className="space-y-10">{c.choose && <ol className="list-decimal space-y-3 ps-5 marker:font-semibold">{c.choose.map((x) => <li key={x} className="ps-1">{x}</li>)}</ol>}<Link href="/contact" className="btn btn-dark">{content[locale].home.ctaSecondary}</Link>
        {locale === "en" && reads.length > 0 && <div><h2 className="h-md">{t("p.articles")}</h2><ul className="mt-3 space-y-3">{reads.slice(0, 3).map((a) => <li key={a.slug}><Link className="tlink" href={{ pathname: "/blog/[slug]", params: { slug: a.slug } }}>{a.title}</Link></li>)}</ul></div>}</div></div></div></>);
}
