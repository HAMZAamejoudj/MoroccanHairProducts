"use client";
import { useSyncExternalStore } from "react";
export interface QuoteItem { id: string; size: string; qty: number }
const KEY = "mhp-quote-v1";
const EMPTY: QuoteItem[] = [];
let cache: QuoteItem[] | null = null;
const subs = new Set<() => void>();

function read(): QuoteItem[] {
  if (cache) return cache;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    cache = Array.isArray(v) ? v.filter((i) => typeof i?.id === "string" && typeof i?.size === "string" && Number.isFinite(i?.qty)) : [];
  } catch { cache = []; }
  return cache!;
}
function write(v: QuoteItem[]) {
  cache = v;
  try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* storage can be blocked: the list still works on this page */ }
  subs.forEach((f) => f());
}
function subscribe(f: () => void) {
  subs.add(f);
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) { cache = null; f(); } };
  window.addEventListener("storage", onStorage);
  return () => { subs.delete(f); window.removeEventListener("storage", onStorage); };
}
export const useQuote = () => useSyncExternalStore(subscribe, read, () => EMPTY);
const clamp = (n: number) => Math.min(100000, Math.max(1, Math.round(n) || 1));
export const quote = {
  add(item: QuoteItem) {
    const list = read(); const i = list.findIndex((x) => x.id === item.id && x.size === item.size);
    write(i < 0 ? [...list, { ...item, qty: clamp(item.qty) }] : list.map((x, n) => (n === i ? { ...x, qty: clamp(item.qty) } : x)));
  },
  update(index: number, patch: Partial<QuoteItem>) { write(read().map((x, n) => (n === index ? { ...x, ...patch, qty: clamp(patch.qty ?? x.qty) } : x))); },
  remove(index: number) { write(read().filter((_, n) => n !== index)); },
  clear() { write([]); },
};
