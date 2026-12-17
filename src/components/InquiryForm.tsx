"use client";
import Image from "next/image";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Lite } from "@/lib/catalog";
import { quote, useQuote } from "@/lib/quote";
import { site } from "@/lib/site";

const PURPOSES = ["wholesale", "private-label", "sample", "documents", "contact"] as const;
type Purpose = (typeof PURPOSES)[number];
type State = "idle" | "sending" | "ok" | "invalid" | "unavailable" | "failed";

export function InquiryForm({ items, withList, purpose: initial }: { items: Lite[]; withList?: boolean; purpose?: string }) {
  const t = useTranslations(); const locale = useLocale(); const list = useQuote();
  const [purpose, setPurpose] = useState<Purpose>(PURPOSES.includes(initial as Purpose) ? (initial as Purpose) : withList ? "wholesale" : "contact");
  const [v, setV] = useState({ name: "", company: "", email: "", phone: "", country: "", message: "", website: "" });
  const [consent, setConsent] = useState(false); const [state, setState] = useState<State>("idle"); const [bad, setBad] = useState<string[]>([]);
  const rows = withList ? list.map((i, n) => ({ ...i, n, p: items.find((x) => x.id === i.id) })).filter((r) => r.p) : [];
  const size = (s: string) => (s === "other" ? t("p.other") : s);

  const asText = () => [`${t(`q.${purpose}`)} – ${site.name}`, "", ...rows.map((r) => `- ${r.p!.name}, ${size(r.size)} × ${r.qty}`), "", v.message, "", v.name, v.company, v.email, v.phone, v.country].filter((x, i, a) => x || a[i - 1]).join("\n");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const b = [!v.name.trim() && "name", !/^\S+@\S+\.\S+$/.test(v.email.trim()) && "email", !v.country.trim() && "country", !v.message.trim() && rows.length === 0 && "message", !consent && "consent"].filter(Boolean) as string[];
    setBad(b);
    if (b.length) { setState("invalid"); document.getElementById(`f-${b[0]}`)?.focus(); return; }
    setState("sending");
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, purpose, locale, items: rows.map(({ id, size: s, qty }) => ({ id, size: s, qty })) }) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.delivered === true) { setState("ok"); if (withList) quote.clear(); } else setState(res.status === 503 ? "unavailable" : res.status === 400 ? "invalid" : "failed");
    } catch { setState("failed"); }
  }
  const F = (k: "name" | "company" | "email" | "phone" | "country", type = "text", auto?: string) => (
    <label className="block font-semibold">{t(`f.${k}`)}<input id={`f-${k}`} type={type} autoComplete={auto} maxLength={200} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} aria-invalid={bad.includes(k) || undefined} dir={k === "email" || k === "phone" ? "ltr" : undefined} className="field mt-2 font-normal" /></label>);

  if (state === "ok") return <p role="status" className="card border-s-4 border-botanical p-8 text-xl">{t("f.ok")}</p>;
  return (
    <form noValidate onSubmit={submit} className={withList ? "grid gap-12 lg:grid-cols-[1.1fr_1fr]" : ""}>
      {withList && <section><h2 className="h-lg">{t("q.list")}</h2>
        {rows.length === 0 ? <div className="card mt-5 p-6"><p>{t("q.empty")}</p><Link href="/products" className="btn btn-line mt-5">{t("q.browse")}</Link></div> : (
          <ul className="mt-5 border-b border-sand">{rows.map((r) => (
            <li key={r.id + r.size} className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-sand py-5">
              <span className="relative size-18 overflow-hidden rounded-xl bg-sand"><Image src={r.p!.img.src} alt="" fill sizes="72px" className="object-cover" /></span>
              <div><Link href={{ pathname: "/products/[slug]", params: { slug: r.p!.slug } }} className="font-semibold hover:underline underline-offset-4">{r.p!.name}</Link>
                <div className="mt-3 flex flex-wrap items-end gap-3">
                  <label className="text-base">{t("p.size")}<select value={r.size} onChange={(e) => quote.update(r.n, { size: e.target.value })} className="field mt-1 block !w-36">{[...r.p!.formats, "other"].map((f) => <option key={f} value={f}>{size(f)}</option>)}</select></label>
                  <label className="text-base">{t("p.qty")}<input type="number" min={1} max={100000} value={r.qty} onChange={(e) => quote.update(r.n, { qty: Number(e.target.value) })} className="field mt-1 block !w-24" /></label>
                  <button type="button" onClick={() => quote.remove(r.n)} className="tlink py-3" aria-label={`${t("cat.remove")}: ${r.p!.name}`}>{t("cat.remove")}</button></div></div></li>))}</ul>)}
      </section>}
      <section className="space-y-5"><h2 className="h-lg">{t("q.details")}</h2>
        <label className="block font-semibold">{t("q.purpose")}<select value={purpose} onChange={(e) => setPurpose(e.target.value as Purpose)} className="field mt-2 font-normal">{PURPOSES.map((p) => <option key={p} value={p}>{t(`q.${p}`)}</option>)}</select></label>
        <div className="grid gap-5 sm:grid-cols-2">{F("name", "text", "name")}{F("company", "text", "organization")}{F("email", "email", "email")}{F("phone", "tel", "tel")}</div>
        {F("country", "text", "country-name")}
        <label className="block font-semibold">{t("f.message")}<textarea id="f-message" rows={5} maxLength={5000} value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })} aria-invalid={bad.includes("message") || undefined} placeholder={t("f.messageHint")} className="field mt-2 font-normal" /></label>
        <div className="sr-only" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => setV({ ...v, website: e.target.value })} /></label></div>
        <label className="flex items-start gap-3"><input id="f-consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={bad.includes("consent") || undefined} className="mt-1 size-5 shrink-0 accent-botanical-deep aria-invalid:outline-2 aria-invalid:outline-[#9b3b22]" /><span>{t("f.consent")} <Link href="/privacy-policy" className="tlink">{t("nav.privacy")}</Link></span></label>
        <div aria-live="polite">{(state === "invalid" || state === "unavailable" || state === "failed") && <div className="card border-s-4 border-[#9b3b22] p-5"><p>{t(`f.${state}`)}</p>{state !== "invalid" && <p className="mt-4 flex flex-wrap gap-3"><a className="btn btn-line" href={`mailto:${site.email}?subject=${encodeURIComponent(site.name)}&body=${encodeURIComponent(asText())}`}>{t("f.byEmail")}</a><a className="btn btn-line" target="_blank" rel="noopener" href={`${site.whatsapp}?text=${encodeURIComponent(asText())}`}>{t("f.byWhatsapp")}</a></p>}</div>}</div>
        <button type="submit" disabled={state === "sending"} className="btn btn-dark w-full sm:w-auto">{state === "sending" ? t("f.sending") : t("f.send")}</button>
      </section>
    </form>
  );
}
