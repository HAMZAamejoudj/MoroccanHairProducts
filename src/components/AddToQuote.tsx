"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { quote, useQuote } from "@/lib/quote";

export function AddToQuote({ id, formats }: { id: string; formats: string[] }) {
  const t = useTranslations("p"); const [size, setSize] = useState(formats[0]); const [qty, setQty] = useState("1");
  const inList = useQuote().some((i) => i.id === id && i.size === size);
  return (
    <form onSubmit={(e) => { e.preventDefault(); quote.add({ id, size, qty: Number(qty) }); }}>
      <fieldset><legend className="font-semibold">{t("size")}</legend>
        <div className="mt-2 flex flex-wrap gap-2">{[...formats, "other"].map((f) => (
          <label key={f} className={`cursor-pointer rounded-full border px-4 py-2 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 ${size === f ? "border-botanical bg-botanical font-bold text-espresso" : "border-olive bg-white text-espresso hover:border-botanical"}`}>
            <input type="radio" name="size" value={f} checked={size === f} onChange={() => setSize(f)} className="sr-only" /><bdi dir={f === "other" ? undefined : "ltr"}>{f === "other" ? t("other") : f}</bdi></label>))}</div></fieldset>
      <div className="mt-5 flex flex-wrap items-end gap-3">
        <label className="font-semibold">{t("qty")}<input type="number" min={1} max={100000} required value={qty} onChange={(e) => setQty(e.target.value)} className="field mt-2 block !w-28 font-normal" /></label>
        <button type="submit" className="btn btn-dark grow sm:grow-0">{inList && <Check className="size-5" aria-hidden="true" />}{inList ? t("added") : t("addQuote")}</button>
      </div>
      <p role="status" className="mt-3 min-h-7">{inList && <Link href="/contact" className="tlink">{t("viewQuote")}</Link>}</p>
    </form>
  );
}
