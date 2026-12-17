import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { content } from "@/content";
import { articles } from "@/content/articles";
import { byId, bySlug, products } from "@/data/products";
import { categorySlug } from "@/data/categories";
import { locales, type Locale } from "@/data/types";
import { AddToQuote } from "@/components/AddToQuote";
import { Gallery } from "@/components/Gallery";
import { Aurora, Crumbs, Faq, JsonLd, ProductTile, Steps, Table, Toc } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { breadcrumb, meta, url } from "@/lib/seo";
import { site } from "@/lib/site";

type P = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => locales.flatMap((locale) => products.map((p) => ({ locale, slug: p.slug[locale] })));
const suffix: Record<Locale, string> = { en: "Wholesale & Private Label", fr: "gros et marque privée", es: "por mayor y marca blanca", ar: "جملة وعلامة خاصة" };
export async function generateMetadata({ params }: P) { const { locale, slug } = await params; const p = bySlug(locale, slug); return p ? meta({ locale, path: "/products/[slug]", slugs: p.slug, title: `${p.t[locale].name} | ${suffix[locale]}`, description: p.t[locale].short, image: p.images[0].src }) : {}; }

const H = ({ id, children }: { id: string; children: React.ReactNode }) => <h2 id={id} className="h-lg">{children}</h2>;
const Ps = ({ p }: { p: string[] }) => <>{p.map((x) => <p key={x} className="measure mt-4">{x}</p>)}</>;

export default async function ProductPage({ params }: P) {
  const { locale, slug } = await params; setRequestLocale(locale); const p = bySlug(locale, slug); if (!p) notFound();
  const t = await getTranslations(); const s = p.t[locale]; const L = locale === "en" ? p.long : null; const cat = content[locale].categories[p.category];
  const catHref = { pathname: "/collections/[slug]" as const, params: { slug: categorySlug(p.category, locale) } };
  const ltr = (x: string) => <bdi dir="ltr">{x}</bdi>;
  const specs: React.ReactNode[][] = [
    [t("spec.type"), t(`kind.${p.kind}`)], ["INCI", p.inci ? ltr(p.inci) : t("spec.toConfirm")],
    ...(p.botanical ? [[t("spec.botanical"), <i key="b">{ltr(p.botanical)}</i>]] : []), ...(p.family ? [[t("spec.family"), ltr(p.family)]] : []), ...(p.part ? [[t("spec.part"), t(`term.${p.part}`)]] : []),
    [t("spec.process"), t(`term.${p.process}`)], [t("spec.appearance"), s.appearance],
    ...p.typical.map(([k, v]) => [`${t(`term.${k}`)} (${t("spec.typical")})`, ltr(v)]),
    [t("spec.formats"), ltr(p.formats.join(", "))], [t("spec.storage"), t("spec.storageVal")], [t("spec.life"), t("spec.lifeVal")],
  ];
  const related = articles.filter((a) => p.articles.includes(a.slug));
  const toc: [string, string][] = L ? [["overview", t("p.overview")], ["description", t("p.description")], ["composition", t("p.composition")], ["uses", t("p.applications")], ["benefits", t("p.benefits")], ["process", t("p.process")], ["specs", t("p.specs")], ["use", t("p.use")], ["care", t("p.precautions")], ["buy", t("p.wholesale")], ["compare", t("p.compare")], ["faq", t("p.faq")]] : [["overview", t("p.overview")], ["uses", t("p.applications")], ["specs", t("p.specs")], ["care", t("p.precautions")], ["docs", t("p.documents")]];
  const page = url(locale, "/products/[slug]", slug);
  return (
    <>
      <JsonLd data={breadcrumb([[t("nav.home"), url(locale, "/")], [cat.name, url(locale, "/collections/[slug]", categorySlug(p.category, locale))], [s.name, page]])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemPage", "@id": page, url: page, name: s.name, description: s.short, inLanguage: locale, primaryImageOfPage: site.url + p.images[0].src, publisher: { "@id": `${site.url}/#org` } }} />
      <section className="hero-bg on-dark relative overflow-hidden rounded-b-[2rem] text-ivory lg:rounded-b-[3.5rem]"><Aurora />
        <div className="wrap relative pb-14 pt-10 lg:pb-20"><Crumbs items={[{ label: t("nav.home"), href: "/" }, { label: cat.name, href: catHref }, { label: s.name }]} />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16"><Gallery images={p.images} name={s.name} />
            <div><span className="pill !bg-mint">{t(`kind.${p.kind}`)}</span><h1 className="page-title mt-5 !text-[clamp(2.4rem,5vw,4.4rem)]">{s.name}</h1><p className="mt-5 text-xl leading-relaxed text-mint">{s.short}</p>
              {p.pending && <p className="card mt-5 border-s-4 border-botanical p-4"><strong>{t("p.pending")}.</strong> {t("p.pendingText")}</p>}
              <div className="mt-8"><AddToQuote id={p.id} formats={p.formats} /></div>
              <ul className="mt-4 flex flex-wrap gap-3 pt-3">{([["sample", "sample"], ["docs", "documents"], ["label", "private-label"]] as const).map(([k, v]) => <li key={k}><Link className="btn btn-line !min-h-11 !px-5" href={{ pathname: "/contact", query: { purpose: v } }}>{t(`p.${k}`)}</Link></li>)}</ul></div></div></div></section>

      <div className="bg-white"><div className="wrap grid gap-12 py-20 lg:grid-cols-[15rem_1fr] lg:gap-20">
        <aside className="hidden lg:block"><div className="sticky top-32"><Toc title={t("p.onPage")} items={toc} /></div></aside>
        <div className="min-w-0 max-w-4xl space-y-16">
          {L ? (<>
            <section><H id="overview">{t("p.overview")}</H><Ps p={L.overview} /></section>
            <section><H id="description">{t("p.description")}</H><Ps p={L.description} /></section>
            <section><H id="composition">{t("p.composition")}</H><Ps p={[L.composition.intro]} /><div className="mt-5"><Table rows={L.composition.rows} caption={t("p.composition")} /></div></section>
            <section><H id="uses">{t("p.applications")}</H><ul className="measure mt-4 list-disc space-y-2 ps-5 marker:text-botanical">{L.applications.map((x) => <li key={x}>{x}</li>)}</ul></section>
            <section><H id="benefits">{t("p.benefits")}</H><dl className="mt-4">{L.benefits.map((b) => <div key={b.title} className="grid gap-2 border-t border-sand py-6 md:grid-cols-[15rem_1fr] md:gap-8"><dt className="h-md font-semibold">{b.title}</dt><dd>{b.text}<span className="mt-3 block border-s-2 border-olive ps-4 text-soft"><span className="font-semibold">{t("p.limit")}:</span> {b.limit}</span></dd></div>)}</dl></section>
            <section><H id="process">{t("p.process")}</H><Ps p={L.process} /></section>
          </>) : (<>
            <section><H id="overview">{t("p.overview")}</H><p className="measure mt-4 text-lg">{s.overview}</p></section>
            <section><H id="uses">{t("p.applications")}</H><ul className="measure mt-4 list-disc space-y-2 ps-5 marker:text-botanical">{s.uses.map((x) => <li key={x}>{x}</li>)}</ul></section>
          </>)}
          <section><H id="specs">{t("p.specs")}</H><div className="mt-4"><Table rows={specs} caption={t("p.specs")} /></div><p className="measure mt-4 text-base text-soft">{t("spec.note")}</p></section>
          {L && <section><H id="use">{t("p.use")}</H><Steps steps={L.use.map((x) => ["", x])} /><h3 className="h-md mt-8">{t("p.hairTypes")}</h3><Ps p={[L.hairTypes]} /></section>}
          <section><H id="care">{t("p.precautions")}</H>{L ? <ul className="measure mt-4 list-disc space-y-2 ps-5 marker:text-botanical">{L.precautions.map((x) => <li key={x}>{x}</li>)}</ul> : <p className="measure mt-4">{s.caution}</p>}</section>
          {L && <section><H id="buy">{t("p.wholesale")}</H><Ps p={[L.wholesale]} /><h3 className="h-md mt-8">{t("p.packaging")}</h3><Ps p={[L.packaging]} /><h3 className="h-md mt-8">{t("p.privateLabel")}</h3><Ps p={[L.privateLabel]} /></section>}
          <section><H id="docs">{t("p.documents")}</H><p className="measure mt-4">{t("p.documentsText")} <Link href="/quality" className="tlink">{t("nav.quality")}</Link></p></section>
          {L && <section><H id="compare">{L.compare.title}</H><div className="mt-5"><Table head={["", L.compare.a, L.compare.b]} rows={L.compare.rows} caption={L.compare.title} /></div><Ps p={[L.compare.note]} /></section>}
          {L && <section><H id="faq">{t("p.faq")}</H><div className="mt-5"><Faq items={L.faq} /></div></section>}
          {locale === "en" && related.length > 0 && <section><h2 className="h-lg">{t("p.articles")}</h2><ul className="mt-4 space-y-3">{related.map((a) => <li key={a.slug}><Link className="tlink" href={{ pathname: "/blog/[slug]", params: { slug: a.slug } }}>{a.title}</Link></li>)}</ul></section>}
        </div></div></div>
      <div className="wrap py-20"><h2 className="h-lg">{t("p.related")}</h2><div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{p.related.map((id) => <ProductTile key={id} p={byId(id)} ratio="aspect-[5/4]" />)}</div></div>
    </>
  );
}
