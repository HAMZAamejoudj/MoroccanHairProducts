import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { locales, type L10n, type Locale } from "@/data/types";
import { englishOnly } from "@/i18n/routing";
import { indexable, site } from "./site";

type Href = Parameters<typeof getPathname>[0]["href"];
export type PathKey = string;

export function url(locale: Locale, path: PathKey, slug?: string) {
  const href = (slug ? { pathname: path, params: { slug } } : path) as Href;
  const p = getPathname({ locale, href });
  return site.url + (p.endsWith("/") ? p.slice(0, -1) : p);
}
export const localesFor = (path: PathKey): readonly Locale[] => (englishOnly.has(path) ? ["en"] : locales);

export function alternates(path: PathKey, slugs?: L10n) {
  const languages: Record<string, string> = {};
  const list = localesFor(path);
  for (const l of list) languages[l] = url(l, path, slugs?.[l]);
  languages["x-default"] = languages.en;
  return languages;
}

export function meta(o: { locale: Locale; path: PathKey; slugs?: L10n; title: string; description: string; image?: string; type?: "website" | "article" }): Metadata {
  const canonical = url(o.locale, o.path, o.slugs?.[o.locale]);
  return {
    title: o.title, description: o.description,
    alternates: { canonical, languages: alternates(o.path, o.slugs) },
    robots: indexable ? undefined : { index: false, follow: false },
    openGraph: { title: o.title, description: o.description, url: canonical, siteName: site.name, locale: o.locale, type: o.type ?? "website", images: [site.url + (o.image ?? "/images/products/argan-nuts.webp")] },
  };
}
export const breadcrumb = (items: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
});
