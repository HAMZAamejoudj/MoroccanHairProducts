"use client";
import { Children, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Horizontal card rail with snap, arrows and a sliding progress dot. */
export function Rail({ children }: { children: React.ReactNode }) {
  const t = useTranslations("tile"); const el = useRef<HTMLUListElement>(null); const [pct, setPct] = useState(0);
  useEffect(() => {
    const n = el.current; if (!n) return;
    const on = () => setPct(n.scrollWidth > n.clientWidth ? Math.min(1, Math.abs(n.scrollLeft) / (n.scrollWidth - n.clientWidth)) : 0);
    on(); n.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { n.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  const go = (d: number) => { const n = el.current; if (!n) return; const rtl = getComputedStyle(n).direction === "rtl"; n.scrollBy({ left: d * (rtl ? -1 : 1) * n.clientWidth * 0.8, behavior: "smooth" }); };
  return (
    <div>
      <ul ref={el} className="-mx-1 flex snap-x snap-mandatory gap-6 overflow-x-auto px-1 pb-6 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {Children.map(children, (c) => <li className="w-[82%] shrink-0 snap-start sm:w-[22rem]">{c}</li>)}
      </ul>
      <div className="mt-2 flex items-center gap-5">
        <span className="font-semibold">{t("scroll")}</span>
        <div className="relative h-px grow bg-espresso/40"><span className="absolute top-1/2 size-5 -translate-y-1/2 rounded-full bg-botanical" style={{ insetInlineStart: `calc(${pct} * (100% - 1.25rem))` }} /></div>
        <div className="flex gap-2"><button type="button" onClick={() => go(-1)} className="grid size-11 place-items-center rounded-full bg-espresso text-ivory hover:bg-botanical-deep" aria-label={t("prev")}><ChevronLeft className="size-5 rtl:rotate-180" aria-hidden="true" /></button><button type="button" onClick={() => go(1)} className="grid size-11 place-items-center rounded-full bg-espresso text-ivory hover:bg-botanical-deep" aria-label={t("next")}><ChevronRight className="size-5 rtl:rotate-180" aria-hidden="true" /></button></div>
      </div>
    </div>
  );
}
