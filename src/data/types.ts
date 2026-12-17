export const locales = ["en", "fr", "es", "ar"] as const;
export type Locale = (typeof locales)[number];
export type L10n = Record<Locale, string>;

export type CategoryId =
  | "shampoos" | "conditioners" | "masks" | "serums" | "sprays"
  | "oils" | "powders" | "hydrosols";

/** Where in the hair routine a product is used. */
export type StepId = "cleanse" | "condition" | "mask" | "finish" | "colour";

export type TermId =
  | "coldPressed" | "steamDistilled" | "macerated" | "dryMilled" | "minedMilled"
  | "blendedOils" | "emulsion" | "surfactant" | "toConfirm"
  | "kernel" | "seed" | "leaf" | "leafTops" | "bulbInOil" | "fruit" | "pod" | "flesh" | "mineral"
  | "oleic" | "linoleic" | "ricinoleic" | "lauric" | "waxEsters" | "cineole" | "lawsone" | "cec" | "surface" | "meltPoint";

/** Long-form English content. Other languages carry `summary` until their long form is translated. */
export interface LongForm {
  overview: string[];
  description: string[];
  composition: { intro: string; rows: [string, string][] };
  applications: string[];
  benefits: { title: string; text: string; limit: string }[];
  process: string[];
  use: string[];
  hairTypes: string;
  precautions: string[];
  packaging: string;
  wholesale: string;
  privateLabel: string;
  compare: { title: string; a: string; b: string; rows: [string, string, string][]; note: string };
  faq: [string, string][];
}

export interface Summary {
  name: string;
  short: string;
  overview: string;
  uses: string[];
  caution: string;
  appearance: string;
}

export interface Product {
  id: string;
  slug: L10n;
  category: CategoryId;
  alsoIn?: CategoryId[];
  steps: StepId[];
  kind: "finished" | "raw";
  images: { src: string; w: number; h: number }[];
  inci: string | null;
  botanical: string | null;
  family: string | null;
  part: TermId | null;
  process: TermId;
  /** Sizes shown on our group's public listings or product labels. */
  formats: string[];
  /** Published reference ranges, not a batch result. */
  typical: [TermId, string][];
  related: string[];
  articles: string[];
  /** Something about the listing still needs the owner's confirmation. */
  pending?: boolean;
  sources: string[];
  t: Record<Locale, Summary>;
  long: LongForm;
}
