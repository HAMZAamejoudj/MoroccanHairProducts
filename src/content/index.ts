import type { Locale } from "@/data/types";
import type { LocaleContent } from "./types";
import { en } from "./en";
import { fr } from "./fr";
import { es } from "./es";
import { ar } from "./ar";
export const content: Record<Locale, LocaleContent> = { en, fr, es, ar };
export * from "./types";
