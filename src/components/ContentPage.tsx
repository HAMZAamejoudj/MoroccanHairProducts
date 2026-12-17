import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { content, type PageKey } from "@/content";
import type { Locale } from "@/data/types";
import type { StaticPath } from "@/i18n/routing";
import { breadcrumb, meta, url } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { Faq, JsonLd, PageHero, Sections, Toc, anchor } from "./ui";

/** Builds the metadata and page for every text page from the content files. */
export function contentPage(key: PageKey, path: StaticPath, cta?: "wholesale" | "private-label" | "documents") {
  type P = { params: Promise<{ locale: Locale }> };
  async function generateMetadata({ params }: P) { const { locale } = await params; const c = content[locale].pages[key]; return c ? meta({ locale, path, title: c.metaTitle, description: c.metaDescription }) : {}; }
  async function Page({ params }: P) {
    const { locale } = await params; setRequestLocale(locale); const c = content[locale].pages[key]; if (!c) notFound(); const t = await getTranslations();
    const toc: [string, string][] = [...c.sections.map((s, i) => [anchor(i), s.h] as [string, string]), ...(c.faq && c.sections.length ? [["faq", t("p.faq")] as [string, string]] : [])];
    return (
      <>
        <JsonLd data={breadcrumb([[t("nav.home"), url(locale, "/")], [c.title, url(locale, path)]])} />
        <PageHero crumbs={[{ label: t("nav.home"), href: "/" }, { label: c.title }]} title={c.title} intro={c.intro}>{cta && <Link href={{ pathname: "/contact", query: { purpose: cta } }} className="btn btn-dark mt-8">{content[locale].home.ctaSecondary}</Link>}</PageHero>
        <div className="bg-white"><div className={`wrap py-16 ${toc.length > 2 ? "grid gap-12 lg:grid-cols-[15rem_1fr] lg:gap-20" : ""}`}>
          {toc.length > 2 && <aside className="hidden lg:block"><div className="sticky top-32 max-h-[calc(100vh-9rem)] overflow-y-auto pb-6"><Toc title={t("p.onPage")} items={toc} /></div></aside>}
          <div className="min-w-0 max-w-5xl"><Sections sections={c.sections} art={!["privacy", "terms", "faq"].includes(key)} />{c.faq && <section id="faq" className={c.sections.length ? "pt-16" : ""}>{c.sections.length > 0 && <h2 className="h-lg mb-6">{t("p.faq")}</h2>}<Faq items={c.faq} /></section>}</div>
        </div></div>
        {cta && <div className="wrap py-20"><h2 className="h-xl max-w-3xl">{content[locale].home.final.h}</h2><p className="measure mt-4">{content[locale].home.final.p}</p><Link href={{ pathname: "/contact", query: { purpose: cta } }} className="btn btn-dark mt-8">{content[locale].home.ctaSecondary}</Link></div>}
      </>
    );
  }
  return { generateMetadata, Page };
}
