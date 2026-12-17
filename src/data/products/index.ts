import type { CategoryId, Locale, Product } from "../types";
import { finished } from "./finished";
import { blends } from "./blends";
import { oils } from "./oils";
import { powders } from "./powders";
import { waters } from "./waters";

export const products: Product[] = [...finished, ...blends, ...oils, ...powders, ...waters];
export const byId = (id: string) => {
  const p = products.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown product: ${id}`);
  return p;
};
export const bySlug = (locale: Locale, slug: string) => products.find((p) => p.slug[locale] === slug);
export const inCategory = (c: CategoryId) => products.filter((p) => p.category === c || p.alsoIn?.includes(c));
