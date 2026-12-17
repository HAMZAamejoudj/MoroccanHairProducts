import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { byId } from "@/data/products";
import type { Locale, Product } from "@/data/types";
import type { Section } from "@/content";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function ProductTile({ p, ratio = "aspect-[4/5]", priority }: { p: Product; ratio?: string; priority?: boolean }) {
  const locale = useLocale() as Locale; const t = useTranslations();
  const im = p.images[0]; const small = im.w < 420;
  return (
    <Link href={{ pathname: "/products/[slug]", params: { slug: p.slug[locale] } }} className="card-dark group flex h-full flex-col">
      <div className={`relative overflow-hidden bg-sand ${ratio}`}>
        <Image src={im.src} alt={t("a11y.photo", { name: p.t[locale].name })} fill priority={priority} sizes={small ? "300px" : "(min-width:1024px) 320px, (min-width:640px) 45vw, 90vw"} className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="h-md">{p.t[locale].name}</h3>
        <p className="mt-2 text-base leading-snug text-sand">{p.t[locale].short}</p>
        <span className="mt-auto pt-5"><span className="pill">{t("tile.view")}</span></span>
      </div>
    </Link>
  );
}

export function ProductRow({ ids, flush }: { ids: string[]; flush?: boolean }) {
  const locale = useLocale() as Locale; const t = useTranslations(); const list = ids.map(byId);
  const one = list.length === 1;
  return (
    <ul className={`${flush ? "" : "mt-8"} grid gap-5 ${one ? "max-w-sm" : "sm:grid-cols-2"}`}>
      {list.map((p) => (
        <li key={p.id}>
          <Link href={{ pathname: "/products/[slug]", params: { slug: p.slug[locale] } }} className="card-dark group flex h-full flex-col">
            <span className={`relative block overflow-hidden bg-sand ${"aspect-[4/5]"}`}><Image src={p.images[0].src} alt="" fill sizes="(min-width:1024px) 420px, (min-width:640px) 45vw, 92vw" className="object-cover" /></span>
            <span className="flex flex-1 flex-col p-5"><span className="block text-xl font-bold leading-tight">{p.t[locale].name}</span><span className="mt-1 block text-base text-sand">{t(`kind.${p.kind}`)}</span><span className="mt-auto pt-4"><span className="pill">{t("tile.view")}</span></span></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Table({ head, rows, caption }: { head?: string[]; rows: React.ReactNode[][]; caption?: string }) {
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={caption ?? head?.filter(Boolean).join(", ")}>
      <table className={`data ${(head?.length ?? rows[0]?.length ?? 0) > 2 ? "min-w-[34rem]" : ""}`}>
        {head && <thead><tr>{head.map((h, i) => (h ? <th key={i} scope="col">{h}</th> : <td key={i} />))}</tr></thead>}
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  return (
    <div className="space-y-3">
      {items.map(([q, a]) => (
        <details key={q} className="card group px-6">
          <summary className="flex items-start justify-between gap-6 py-5 font-semibold text-lg leading-snug">
            {q}
            <svg viewBox="0 0 20 20" className="mt-1 size-5 shrink-0 transition-transform group-open:rotate-45" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M10 3v14M3 10h14" /></svg>
          </summary>
          <p className="measure pb-6">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function Steps({ steps }: { steps: [string, string][] }) {
  return (
    <ol className="mt-6 border-s-2 border-botanical">
      {steps.map(([h, p], i) => (
        <li key={h + p} className="relative ps-8 pb-7 last:pb-0">
          <span className="absolute -start-[1.05rem] top-0 grid size-8 place-items-center rounded-full bg-botanical-deep text-base font-semibold text-white">{i + 1}</span>
          {h && <h3 className="h-md">{h}</h3>}<p className={h ? "mt-1 text-soft" : "pt-0.5"}>{p}</p>
        </li>
      ))}
    </ol>
  );
}

export const anchor = (i: number) => `s${i + 1}`;

const ART = ["argan-oil", "henna-powder", "hair-spray", "castor-oil", "sidr-hydrosol", "coconut-oil", "shikakai-powder", "peppermint-hydrosol", "onion-oil", "jojoba-oil", "neutral-henna", "amla-powder"];

export function Sections({ sections, art }: { sections: Section[]; art?: boolean }) {
  let k = 0;
  return (
    <>
      {sections.map((s, i) => {
        const text = (
          <div>
            <h2 className="h-lg">{s.h}</h2>
            {s.p?.map((p) => <p key={p} className="measure mt-4">{p}</p>)}
            {s.list && <ul className="measure mt-5 list-disc space-y-2 ps-5 marker:text-botanical">{s.list.map((x) => <li key={x}>{x}</li>)}</ul>}
          </div>
        );
        const side = art && !s.table && !s.steps && !s.products && (s.p?.length ?? 0) > 0 ? ART[k++ % ART.length] : null;
        return (
          <section key={s.h} id={anchor(i)} className="pt-16 first:pt-0">
            {side ? (
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
                {text}
                <figure className={`relative aspect-[4/5] overflow-hidden rounded-[28px] bg-sand ${k % 2 ? "lg:order-last" : "lg:order-first"}`}><Image src={`/images/products/${side}.webp`} alt="" fill sizes="(min-width:1024px) 480px, 92vw" className="object-cover" /></figure>
              </div>
            ) : text}
            {s.steps && <Steps steps={s.steps} />}
            {s.table && <div className="mt-6"><Table head={s.table.head} rows={s.table.rows} caption={s.h} /></div>}
            {s.products && <ProductRow ids={s.products} />}
          </section>
        );
      })}
    </>
  );
}

export function Toc({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <nav aria-label={title} className="text-base">
      <p className="font-semibold">{title}</p>
      <ul className="mt-3 space-y-2">{items.map(([id, h]) => <li key={id}><a href={`#${id}`} className="text-soft hover:text-espresso hover:underline underline-offset-4">{h}</a></li>)}</ul>
    </nav>
  );
}

export function Crumbs({ items }: { items: { label: string; href?: React.ComponentProps<typeof Link>["href"] }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-base text-soft">
      <ol className="flex flex-wrap gap-x-2">
        {items.map((c, i) => (
          <li key={c.label} className="flex gap-2">{i > 0 && <span aria-hidden="true">/</span>}{c.href ? <Link href={c.href} className="hover:underline underline-offset-4">{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

export function Aurora() { return <div aria-hidden="true" className="aurora pointer-events-none absolute inset-0"><span /><span /><span /></div>; }

/** Dark green page opening with a large green title, as on the best-known wholesale oil sites. */
export function PageHero({ crumbs, title, intro, aside, children }: { crumbs: { label: string; href?: React.ComponentProps<typeof Link>["href"] }[]; title: string; intro?: string | string[]; aside?: React.ReactNode; children?: React.ReactNode }) {
  const paras = intro === undefined ? [] : Array.isArray(intro) ? intro : [intro];
  return (
    <section className="hero-bg on-dark relative overflow-hidden rounded-b-[2rem] text-ivory lg:rounded-b-[3.5rem]">
      <Aurora />
      <div className="wrap relative pb-14 pt-10 lg:pb-20">
        <Crumbs items={crumbs} />
        <div className={`mt-8 ${aside ? "grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]" : ""}`}>
          <div><h1 className="page-title max-w-4xl">{title}</h1>{paras.map((x) => <p key={x} className="measure mt-6 text-xl leading-relaxed text-mint">{x}</p>)}{children}</div>
          {aside}
        </div>
      </div>
    </section>
  );
}
