import { defineRouting } from "next-intl/routing";
import { locales } from "@/data/types";

const l = (en: string, fr: string, es: string, ar = en) => ({ en, fr, es, ar });

export const routing = defineRouting({
  locales, defaultLocale: "en", localePrefix: "always", localeDetection: false,
  pathnames: {
    "/": "/",
    "/products": l("/products", "/produits", "/productos"),
    "/products/[slug]": l("/products/[slug]", "/produits/[slug]", "/productos/[slug]"),
    "/collections/[slug]": l("/collections/[slug]", "/collections/[slug]", "/colecciones/[slug]"),
    "/benefits": "/benefits",
    "/solutions": "/solutions",
    "/blog": "/blog",
    "/blog/[slug]": "/blog/[slug]",
    "/private-label": l("/private-label", "/marque-privee", "/marca-blanca"),
    "/wholesale": l("/wholesale", "/vente-en-gros", "/por-mayor"),
    "/quality": l("/quality", "/qualite", "/calidad"),
    "/about": l("/about", "/a-propos", "/nosotros"),
    "/faq": l("/faq", "/questions-frequentes", "/preguntas-frecuentes"),
    "/contact": l("/contact", "/contact", "/contacto"),
    "/privacy-policy": l("/privacy-policy", "/politique-de-confidentialite", "/politica-de-privacidad"),
    "/terms": l("/terms", "/conditions-generales", "/terminos"),
  },
});
export type StaticPath = Exclude<keyof typeof routing.pathnames, `${string}[slug]`>;
/** Pages that exist in English only until their translation is finished. */
export const englishOnly = new Set<string>(["/benefits", "/solutions", "/blog", "/blog/[slug]"]);
