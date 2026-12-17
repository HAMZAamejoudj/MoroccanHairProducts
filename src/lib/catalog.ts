import { products } from "@/data/products";
import type { CategoryId, Locale, StepId, TermId } from "@/data/types";
/** Light product records for client components, so long texts stay on the server. */
export interface Lite {
  id: string; slug: string; name: string; short: string; category: CategoryId; cats: CategoryId[]; steps: StepId[]; kind: "finished" | "raw";
  img: { src: string; w: number; h: number }; inci: string | null; botanical: string | null; process: TermId; appearance: string; formats: string[]; pending: boolean; search: string;
}
export const lite = (locale: Locale): Lite[] => products.map((p) => ({
  id: p.id, slug: p.slug[locale], name: p.t[locale].name, short: p.t[locale].short, category: p.category, cats: [p.category, ...(p.alsoIn ?? [])], steps: p.steps, kind: p.kind,
  img: p.images[0], inci: p.inci, botanical: p.botanical, process: p.process, appearance: p.t[locale].appearance, formats: p.formats, pending: !!p.pending,
  search: [p.t[locale].name, p.t.en.name, p.t[locale].short, p.inci, p.botanical].join(" ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""),
}));
