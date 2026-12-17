import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { articles } from "@/content/articles";
import type { Locale } from "@/data/types";
import { Faq, PageHero, JsonLd, ProductRow, Sections, Toc, anchor } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { breadcrumb, meta, url } from "@/lib/seo";
import { site } from "@/lib/site";
type P = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ locale: "en", slug: a.slug }));
const same = (s: string) => ({ en: s, fr: s, es: s, ar: s });
export async function generateMetadata({ params }: P) { const { slug } = await params; const a = articles.find((x) => x.slug === slug); return a ? meta({ locale: "en", path: "/blog/[slug]", slugs: same(slug), title: a.metaTitle, description: a.metaDescription, image: `/images/products/${a.image}.webp`, type: "article" }) : {}; }
export default async function ArticlePage({ params }: P) {
  const { locale, slug } = await params; setRequestLocale(locale); const a = articles.find((x) => x.slug === slug); if (!a) notFound(); const t = await getTranslations(); const page = url("en", "/blog/[slug]", slug);
  const toc: [string, string][] = [...a.sections.map((s, i) => [anchor(i), s.h] as [string, string]), ["faq", t("p.faq")], ["refs", t("b.refs")]];
  return (<article><JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.metaDescription, datePublished: a.date, dateModified: a.date, inLanguage: "en", image: `${site.url}/images/products/${a.image}.webp`, mainEntityOfPage: page, author: { "@type": "Organization", name: site.operator }, publisher: { "@id": `${site.url}/#org` } }} /><JsonLd data={breadcrumb([[t("nav.home"), url("en", "/")], [t("nav.blog"), url("en", "/blog")], [a.title, page]])} />
    <PageHero crumbs={[{ label: t("nav.home"), href: "/" }, { label: t("nav.blog"), href: "/blog" }]} title={a.title} intro={a.intro} aside={<div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-sand"><Image src={`/images/products/${a.image}.webp`} alt="" fill priority sizes="(min-width:1024px) 480px, 92vw" className="object-cover" /></div>} />
    <div className="bg-white"><div className="wrap grid gap-12 py-16 lg:grid-cols-[15rem_1fr] lg:gap-20"><aside className="lg:block"><div className="lg:sticky lg:top-32"><Toc title={t("b.toc")} items={toc} /></div></aside>
      <div className="min-w-0 max-w-4xl"><Sections sections={a.sections} /><section id="faq" className="pt-14"><h2 className="h-lg mb-5">{t("p.faq")}</h2><Faq items={a.faq} /></section>
        <section className="pt-14"><h2 className="h-lg">{t("b.products")}</h2><ProductRow ids={a.products} /><Link href="/contact" className="btn btn-dark mt-8">Build a quote</Link></section>
        <section id="refs" className="pt-14"><h2 className="h-lg">{t("b.refs")}</h2><ul className="measure mt-4 space-y-3 text-base">{a.refs.map((r) => <li key={r.text}>{r.url ? <a className="tlink" href={r.url} rel="noopener">{r.text}</a> : r.text}</li>)}</ul></section></div></div></div></article>);
}
