import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { articles } from "@/content/articles";
import type { Locale } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/ui";
import { meta } from "@/lib/seo";
export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: "en" }];
export const generateMetadata = () => meta({ locale: "en", path: "/blog", title: "Hair Care Journal for Buyers and Formulators", description: "Referenced articles on argan oil, henna and indigo, ghassoul, masks, INCI lists and choosing hair oils." });
export default async function Blog({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params; setRequestLocale(locale);
  return (<>
    <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Journal" }]} title="Hair care journal" intro="Longer reads for people who buy, sell or formulate hair products. Claims that rest on a study link to it." />
    <div className="wrap pb-24 pt-14"><ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{articles.map((a, i) => <li key={a.slug}><Link href={{ pathname: "/blog/[slug]", params: { slug: a.slug } }} className="card-dark group flex h-full flex-col"><span className="relative block aspect-[4/3] overflow-hidden bg-sand"><Image src={`/images/products/${a.image}.webp`} alt="" fill priority={i < 3} sizes="(min-width:1024px) 400px, (min-width:640px) 45vw, 92vw" className="object-cover" /></span><span className="flex flex-1 flex-col p-6"><span className="block text-2xl font-bold leading-tight">{a.title}</span><span className="mt-3 block text-sand">{a.metaDescription}</span><span className="mt-auto pt-5"><span className="pill">Read the article</span></span></span></Link></li>)}</ul></div></>);
}
