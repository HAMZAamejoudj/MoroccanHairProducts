"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Search } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { CategoryId, StepId } from "@/data/types";
import type { Lite } from "@/lib/catalog";
import { quote, useQuote } from "@/lib/quote";

const STEPS: StepId[] = ["cleanse", "condition", "mask", "finish", "colour"];
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

export function Catalog({ items, cats, initialStep }: { items: Lite[]; cats: { id: CategoryId; name: string }[]; initialStep?: StepId }) {
  const t = useTranslations(); const [q, setQ] = useState(""); const [cat, setCat] = useState<CategoryId | "">(""); const [step, setStep] = useState<StepId | "">(initialStep ?? ""); const [kind, setKind] = useState("");
  const [cmp, setCmp] = useState<string[]>([]); const list = useQuote();
  const shown = useMemo(() => { const words = norm(q).split(/\s+/).filter(Boolean); return items.filter((p) => (!cat || p.cats.includes(cat)) && (!step || p.steps.includes(step)) && (!kind || p.kind === kind) && words.every((w) => p.search.includes(w))); }, [items, q, cat, step, kind]);
  const compared = cmp.map((id) => items.find((p) => p.id === id)!);
  const clear = () => { setQ(""); setCat(""); setStep(""); setKind(""); };
  const chip = (on: boolean) => `rounded-full px-4 py-2 text-base ${on ? "bg-espresso text-ivory" : "bg-white hover:bg-sand"}`;
  return (
    <div>
      <div className="grid gap-5 border-y border-sand py-6 lg:grid-cols-[1.2fr_1fr_1fr]">
        <label className="font-semibold">{t("cat.search")}<span className="relative mt-2 block"><Search className="pointer-events-none absolute start-3 top-3.5 size-5 text-soft" aria-hidden="true" /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("cat.searchHint")} className="field !ps-11 font-normal" /></span></label>
        <label className="font-semibold">{t("cat.type")}<select value={cat} onChange={(e) => setCat(e.target.value as CategoryId)} className="field mt-2 font-normal"><option value="">{t("cat.all")}</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
        <label className="font-semibold">{t("cat.kind")}<select value={kind} onChange={(e) => setKind(e.target.value)} className="field mt-2 font-normal"><option value="">{t("cat.all")}</option><option value="finished">{t("kind.finished")}</option><option value="raw">{t("kind.raw")}</option></select></label>
        <fieldset className="lg:col-span-3"><legend className="font-semibold">{t("cat.step")}</legend><div className="mt-2 flex flex-wrap gap-2"><button type="button" aria-pressed={!step} onClick={() => setStep("")} className={chip(!step)}>{t("cat.all")}</button>{STEPS.map((s) => <button key={s} type="button" aria-pressed={step === s} onClick={() => setStep(s)} className={chip(step === s)}>{t(`steps.${s}`)}</button>)}</div></fieldset>
      </div>
      <div className="flex min-h-14 items-center justify-between"><p role="status">{t("cat.results", { n: shown.length })}</p>{(q || cat || step || kind) && <button type="button" onClick={clear} className="tlink">{t("cat.clear")}</button>}</div>

      {compared.length > 0 && (
        <section className="card mb-10 p-5 sm:p-8" aria-label={t("cat.compareTitle")}>
          <h2 className="h-lg">{t("cat.compareTitle")}</h2>
          <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label={t("cat.compareTitle")}><table className="data min-w-[40rem] table-fixed"><thead><tr><td className="w-36" />{compared.map((p) => <th key={p.id} scope="col"><Link className="tlink" href={{ pathname: "/products/[slug]", params: { slug: p.slug } }}>{p.name}</Link><button type="button" className="mt-1 block font-normal text-soft underline underline-offset-4" onClick={() => setCmp(cmp.filter((x) => x !== p.id))}>{t("cat.remove")}</button></th>)}</tr></thead>
            <tbody>{([["spec.type", (p) => t(`kind.${p.kind}`)], ["cat.step", (p) => p.steps.map((s) => t(`steps.${s}`)).join(", ")], ["spec.botanical", (p) => p.botanical ?? "–"], ["spec.process", (p) => t(`term.${p.process}`)], ["spec.appearance", (p) => p.appearance], ["spec.formats", (p) => p.formats.join(", ")]] as [string, (p: Lite) => string][]).map(([k, f]) => <tr key={k}><th scope="row">{t(k)}</th>{compared.map((p) => <td key={p.id}><bdi>{f(p)}</bdi></td>)}</tr>)}</tbody></table></div>
          {cmp.length === 3 && <p className="mt-3 text-soft">{t("cat.compareFull")}</p>}
        </section>
      )}

      {shown.length === 0 ? <p className="measure py-12 text-xl">{t("cat.none")}</p> : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{shown.map((p, i) => {
          const inList = list.some((x) => x.id === p.id); const on = cmp.includes(p.id);
          return <li key={p.id} className="card-dark on-dark flex flex-col">
            <Link href={{ pathname: "/products/[slug]", params: { slug: p.slug } }} className="group block"><div className="relative aspect-[5/4] overflow-hidden bg-sand"><Image src={p.img.src} alt={t("a11y.photo", { name: p.name })} fill priority={i < 3} sizes="(min-width:1024px) 400px, (min-width:640px) 45vw, 92vw" className={p.img.w < 420 ? "object-contain" : "object-cover"} /></div>
              <h2 className="h-md mx-5 mt-5 group-hover:underline underline-offset-4">{p.name}</h2></Link>
            <p className="mx-5 mt-1 text-base text-sand">{t(`kind.${p.kind}`)}{p.pending && <span className="ms-2 rounded-full bg-mint px-2.5 py-0.5 text-espresso">{t("p.pending")}</span>}</p>
            <p className="mx-5 mt-2 text-base">{p.short}</p>
            <div className="mx-5 mb-5 mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-4"><button type="button" className="btn btn-dark !min-h-11 !px-4" onClick={() => quote.add({ id: p.id, size: p.formats[0], qty: 1 })} disabled={inList}>{inList ? t("p.added") : t("p.addQuote")}</button>
              <label className="flex cursor-pointer items-center gap-2 py-2"><input type="checkbox" className="size-5 accent-botanical" checked={on} disabled={!on && cmp.length >= 3} onChange={() => setCmp(on ? cmp.filter((x) => x !== p.id) : [...cmp, p.id])} />{t("cat.compare")}</label></div></li>;
        })}</ul>)}
    </div>
  );
}
