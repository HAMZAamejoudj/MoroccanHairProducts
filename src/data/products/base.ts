import type { Product } from "../types";
import sizes from "../image-sizes.json";

const S = sizes as Record<string, number[]>;
export const img = (...names: string[]) =>
  names.map((n) => ({ src: `/images/products/${n}.webp`, w: S[n][0], h: S[n][1] }));
export const ORG = "https://www.moroccanorganica.com";
export const define = (p: Product) => p;
