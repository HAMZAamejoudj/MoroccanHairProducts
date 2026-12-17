"use client";
import { useEffect, useRef, useState } from "react";
import { useSelectedLayoutSegments } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Check, Globe, Menu, X } from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { englishOnly, routing } from "@/i18n/routing";
import { locales, type L10n, type Locale } from "@/data/types";

type Href = React.ComponentProps<typeof Link>["href"];
const names: Record<Locale, string> = { en: "English", fr: "Français", es: "Español", ar: "العربية" };

export function Header({ slugs }: { slugs: L10n[] }) {
  const t = useTranslations("nav"); const locale = useLocale() as Locale;
  // Layout segments follow the file routes, so they are the same on the server and in the browser even though addresses are translated.
  const [section, slug] = useSelectedLayoutSegments();
  const path = !section ? "/" : slug ? `/${section}/[slug]` : `/${section}`;
  const [open, setOpen] = useState(false); const btn = useRef<HTMLButtonElement>(null);
  const [lang, setLang] = useState(false); const langBox = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("keydown", onKey); document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    if (!lang) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLang(false); };
    const onDown = (e: MouseEvent) => { if (!langBox.current?.contains(e.target as Node)) setLang(false); };
    document.addEventListener("keydown", onKey); document.addEventListener("mousedown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onDown); };
  }, [lang]);

  const all: [Href, string][] = [["/products", t("products")], ["/benefits", t("benefits")], ["/solutions", t("solutions")], ["/private-label", t("privateLabel")], ["/wholesale", t("wholesale")], ["/quality", t("quality")], ["/blog", t("blog")], ["/about", t("about")], ["/contact", t("contact")]];
  const links = all.filter(([h]) => locale === "en" || !englishOnly.has(h as string));

  const target = (l: Locale): Href => {
    if (l !== "en" && englishOnly.has(path)) return "/";
    if (slug) {
      if (path === "/blog/[slug]") return { pathname: path, params: { slug: slug! } } as Href;
      const cur = decodeURIComponent(slug ?? ""); const m = slugs.find((s) => s[locale] === cur);
      return (m ? { pathname: path, params: { slug: m[l] } } : "/products") as Href;
    }
    return (path in routing.pathnames ? path : "/") as Href;
  };
  const langs = (cls: string) => (
    <ul className={cls} aria-label={t("language")}>
      {locales.map((l) => <li key={l}><Link href={target(l)} locale={l} lang={l} hrefLang={l} prefetch={false} aria-current={l === locale ? "true" : undefined} className={`inline-block py-1 ${l === locale ? "font-semibold" : "text-soft hover:text-espresso"}`} onClick={() => setOpen(false)}>{names[l]}</Link></li>)}
    </ul>
  );

  return (
    <header className="sticky top-0 z-40 bg-espresso text-ivory">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-espresso focus:p-3 focus:text-ivory">{t("skip")}</a>
      <div className="wrap flex h-20 items-center justify-between gap-6 nav:h-24">
        <Link href="/" aria-label="Moroccan Hair Products" dir="ltr" className="shrink-0"><Image src="/images/mhp-logo-header.webp" alt="Moroccan Hair Products" width={460} height={233} className="h-14 w-auto nav:h-[4.75rem]" priority /></Link>
        <nav aria-label={t("menu")} className="hidden nav:block"><ul className="flex gap-6 text-base">{links.map(([h, l]) => <li key={l}><Link href={h} aria-current={path === h ? "page" : undefined} className={`py-2 hover:underline underline-offset-8 ${path === h ? "underline decoration-2 decoration-botanical" : ""}`}>{l}</Link></li>)}</ul></nav>
        <div className="flex items-center gap-2">
          <div ref={langBox} className="relative hidden nav:block">
            <button type="button" className="btn btn-dark !min-h-11 !px-4" aria-expanded={lang} aria-haspopup="true" aria-label={t("language")} onClick={() => setLang(!lang)}><Globe className="size-5" aria-hidden="true" /><span lang={locale}>{names[locale]}</span></button>
            {lang && <ul className="absolute end-0 top-full z-50 mt-2 min-w-44 overflow-hidden rounded-2xl border border-sand bg-white py-1 text-espresso shadow-lg" aria-label={t("language")}>{locales.map((l) => <li key={l}><Link href={target(l)} locale={l} lang={l} hrefLang={l} prefetch={false} aria-current={l === locale ? "true" : undefined} onClick={() => setLang(false)} className={`flex items-center justify-between gap-4 px-4 py-2.5 hover:bg-ivory ${l === locale ? "font-semibold" : ""}`}>{names[l]}{l === locale && <Check className="size-4" aria-hidden="true" />}</Link></li>)}</ul>}
          </div>
          <button ref={btn} type="button" className="grid size-11 place-items-center nav:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}<span className="sr-only">{open ? t("close") : t("menu")}</span></button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-20 overflow-y-auto bg-ivory text-espresso nav:hidden">
          <nav className="wrap py-6" aria-label={t("menu")}><ul>{links.map(([h, l]) => <li key={l} className="border-b border-sand"><Link href={h} className="block py-4 text-2xl font-medium" onClick={() => setOpen(false)}>{l}</Link></li>)}</ul>{langs("mt-6 flex flex-wrap gap-x-6 gap-y-2")}</nav>
        </div>
      )}
    </header>
  );
}
