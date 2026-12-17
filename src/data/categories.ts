import type { CategoryId, L10n, Locale } from "./types";
export const categories: { id: CategoryId; slug: L10n }[] = [
  { id: "shampoos", slug: { en: "hair-shampoos", fr: "shampooings", es: "champus", ar: "hair-shampoos" } },
  { id: "conditioners", slug: { en: "hair-conditioners", fr: "apres-shampooings", es: "acondicionadores", ar: "hair-conditioners" } },
  { id: "masks", slug: { en: "hair-masks", fr: "masques-capillaires", es: "mascarillas-capilares", ar: "hair-masks" } },
  { id: "serums", slug: { en: "hair-serums", fr: "serums-capillaires", es: "serums-capilares", ar: "hair-serums" } },
  { id: "sprays", slug: { en: "hair-sprays", fr: "sprays-capillaires", es: "sprays-capilares", ar: "hair-sprays" } },
  { id: "oils", slug: { en: "hair-oils", fr: "huiles-capillaires", es: "aceites-capilares", ar: "hair-oils" } },
  { id: "powders", slug: { en: "botanical-hair-powders", fr: "poudres-vegetales", es: "polvos-vegetales", ar: "botanical-hair-powders" } },
  { id: "hydrosols", slug: { en: "hair-hydrosols", fr: "hydrolats-capillaires", es: "hidrolatos-capilares", ar: "hair-hydrosols" } },
];
export const categoryBySlug = (locale: Locale, slug: string) => categories.find((c) => c.slug[locale] === slug);
export const categorySlug = (id: CategoryId, locale: Locale) => categories.find((c) => c.id === id)!.slug[locale];
