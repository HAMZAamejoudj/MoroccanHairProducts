import type { CategoryId } from "@/data/types";
export interface Section { h: string; p?: string[]; list?: string[]; steps?: [string, string][]; table?: { head: string[]; rows: string[][] }; products?: string[] }
export interface PageContent { title: string; metaTitle: string; metaDescription: string; intro: string; sections: Section[]; faq?: [string, string][] }
export interface CategoryContent { name: string; metaDescription: string; intro: string; body: string[]; choose?: string[] }
export interface HomeContent {
  metaTitle: string; metaDescription: string; h1: string; lead: string; ctaPrimary: string; ctaSecondary: string;
  intro: { h: string; p: string[] };
  routine: { h: string; p: string; steps: Record<"cleanse" | "condition" | "mask" | "finish" | "colour", string> };
  finished: { h: string; p: string };
  oils: { h: string; p: string; cols: string[]; rows: [string, string, string, string][] };
  masks: { h: string; p: string };
  pair: { h: string; p: string };
  powders: { h: string; p: string };
  scalp: { h: string; p: string[] };
  heritage: { h: string; p: string[] };
  benefits: { h: string; p: string };
  label: { h: string; p: string; list: string[] };
  wholesale: { h: string; p: string };
  quality: { h: string; p: string };
  honest: { h: string; items: [string, string][] };
  journal: { h: string; p: string };
  faqH: string; faq: [string, string][];
  final: { h: string; p: string };
}
export type PageKey = "products" | "benefits" | "solutions" | "privateLabel" | "wholesale" | "quality" | "about" | "faq" | "privacy" | "terms" | "contact" | "quote";
export interface LocaleContent { home: HomeContent; pages: Partial<Record<PageKey, PageContent>>; categories: Record<CategoryId, CategoryContent> }
