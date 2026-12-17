import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { articles } from "@/content/articles";
import type { L10n } from "@/data/types";
import { alternates, localesFor, url } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  const out: MetadataRoute.Sitemap = [];
  const add = (path: string, slugs?: L10n) => { for (const l of localesFor(path)) out.push({ url: url(l, path, slugs?.[l]), alternates: { languages: alternates(path, slugs) } }); };
  Object.keys(routing.pathnames).filter((p) => !p.includes("[")).forEach((p) => add(p));
  products.forEach((p) => add("/products/[slug]", p.slug)); categories.forEach((c) => add("/collections/[slug]", c.slug));
  articles.forEach((a) => add("/blog/[slug]", { en: a.slug, fr: a.slug, es: a.slug, ar: a.slug }));
  return out;
}
