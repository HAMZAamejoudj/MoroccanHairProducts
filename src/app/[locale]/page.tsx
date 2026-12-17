import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { content } from "@/content";
import { articles } from "@/content/articles";
import { byId, inCategory } from "@/data/products";
import { categories, categorySlug } from "@/data/categories";
import type { Locale, StepId } from "@/data/types";
import { Aurora, Faq, ProductRow, ProductTile, Table } from "@/components/ui";
import { HeroStage } from "@/components/HeroScene";
import { ArrowUpRight } from "lucide-react";
import { CategoryIcon } from "@/components/CategoryIcon";
import { Rail } from "@/components/Rail";
import { meta } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) { const { locale } = await params; const h = content[locale].home; return meta({ locale, path: "/", title: h.metaTitle, description: h.metaDescription }); }


export default async function Home({ params }: P) {
  const { locale } = await params; setRequestLocale(locale); const t = await getTranslations(); const h = content[locale].home; const c = content[locale].categories; const en = locale === "en";
  const product = (id: string) => ({ pathname: "/products/[slug]" as const, params: { slug: byId(id).slug[locale] } });
  const name = (id: string) => byId(id).t[locale].name;
  const cat = (id: Parameters<typeof categorySlug>[0]) => ({ pathname: "/collections/[slug]" as const, params: { slug: categorySlug(id, locale) } });
  return (
    <>
      <section className="hero-bg on-dark relative overflow-hidden rounded-b-[2rem] text-ivory lg:rounded-b-[3.5rem]">
        <Aurora />
        <div className="wrap relative grid items-center gap-12 py-14 lg:min-h-[44rem] lg:grid-cols-[1.15fr_1fr] lg:py-20">
          <div><h1 className="display">{h.h1}</h1><p className="mt-7 max-w-xl text-xl leading-relaxed text-mint">{h.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link href="/products" className="btn btn-dark">{h.ctaPrimary}</Link><Link href="/contact" className="btn btn-line">{h.ctaSecondary}</Link></div></div>
          <HeroStage className="relative mx-auto aspect-[10/11] w-full max-w-md lg:max-w-[34rem]">
            <span aria-hidden="true" className="orb absolute -left-[6%] bottom-[4%] size-[34%] rounded-full" style={{ transform: "translateZ(-60px)", background: "radial-gradient(circle at 32% 28%, #f2ffe6 0%, #8be88a 24%, #2f9a4b 58%, #0e3a22 100%)", boxShadow: "0 40px 60px -20px rgba(0,0,0,.55), inset -14px -18px 30px rgba(6,40,20,.55)" }} />
            <span aria-hidden="true" className="orb absolute right-[30%] top-[-4%] size-[13%] rounded-full" style={{ transform: "translateZ(150px)", animationDelay: "-3s", background: "radial-gradient(circle at 32% 28%, #ffffff 0%, #c9ecb8 30%, #57c75a 70%, #1f6b34 100%)", boxShadow: "0 20px 30px -12px rgba(0,0,0,.5)" }} />
            {([
              { id: "indigo-powder", z: 70, box: "left-[0%] top-[14%] w-[62%] aspect-square rounded-[28px]", ring: "rounded-[28px]", d: "0s", pr: true },
              { id: "henna-powder", z: 120, box: "right-[0%] top-[0%] w-[42%] aspect-square rounded-[24px]", ring: "rounded-[24px]", d: "-2.3s", pr: true },
              { id: "neutral-henna", z: 40, box: "right-[0%] bottom-[8%] w-[44%] aspect-square rounded-[24px]", ring: "rounded-[24px]", d: "-4.1s", pr: false },
            ] as const).map((p) => (
              <div key={p.id} className={`absolute ${p.box.split(" ").filter((c) => !c.startsWith("rounded")).join(" ")}`} style={{ transform: `translateZ(${p.z}px)`, transformStyle: "preserve-3d" }}>
                <div className="hero-float size-full" style={{ animationDelay: p.d }}>
                  <span aria-hidden="true" className={`absolute inset-0 translate-x-4 translate-y-4 border border-botanical/70 ${p.ring}`} style={{ transform: "translate3d(1rem,1rem,-40px)" }} />
                  <Link href={product(p.id)} className={`relative block size-full overflow-hidden bg-white shadow-[0_34px_50px_-20px_rgba(0,0,0,.6)] ${p.ring}`}><Image src={`/images/products/${p.id}.webp`} alt={t("a11y.photo", { name: name(p.id) })} fill priority={p.pr} quality={85} sizes="(min-width:1024px) 330px, 55vw" className="object-contain" /></Link>
                </div>
              </div>
            ))}
          </HeroStage>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28"><div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]"><h2 className="h-xl">{h.intro.h}</h2><div className="space-y-5 text-lg">{h.intro.p.map((p) => <p key={p} className="measure">{p}</p>)}</div></div></section>

      <section className="wrap py-20 lg:py-28">
        <h2 className="h-xl max-w-3xl">{h.routine.h}</h2><p className="measure mt-4">{h.routine.p}</p>
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:items-start">{(["cleanse", "condition", "mask", "finish", "colour"] as StepId[]).map((s, i) => (
          <li key={s} className="lg:mt-[var(--o)]" style={{ "--o": `${i * 2.75}rem` } as React.CSSProperties}><Link href={{ pathname: "/products", query: { step: s } }} className="card group relative flex min-h-[16rem] flex-col overflow-hidden border border-sand p-6 shadow-[0_18px_40px_-28px_rgba(31,51,38,.55)] transition duration-300 hover:-translate-y-1.5 hover:border-botanical hover:shadow-[0_28px_50px_-26px_rgba(31,51,38,.6)]">
            <span aria-hidden="true" className="block text-center text-[5.5rem] font-extrabold leading-none text-mint transition-colors group-hover:text-botanical">{i + 1}</span>
            <h3 className="h-md relative mt-5 text-center"><span className="sr-only">{i + 1}. </span>{t(`steps.${s}`)}</h3><p className="relative mt-2 flex-1 pb-5 text-center text-base text-soft">{h.routine.steps[s]}</p>
            <span className="pill relative self-center text-sm">{t("tile.view")}</span></Link></li>))}</ol>
        <ul className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">{categories.map((k) => (
          <li key={k.id}><Link href={cat(k.id)} className="card group flex h-full min-h-[15rem] flex-col border border-sand p-6 shadow-[0_14px_34px_-26px_rgba(31,51,38,.5)] transition duration-300 hover:-translate-y-1 hover:border-espresso hover:bg-espresso hover:text-ivory hover:shadow-[0_26px_44px_-26px_rgba(31,51,38,.65)]">
            <span className="flex items-start justify-between"><span aria-hidden="true" className="grid size-[5.5rem] place-items-center rounded-2xl bg-mint text-botanical-deep transition-colors duration-300 group-hover:bg-botanical group-hover:text-espresso"><CategoryIcon id={k.id} className="size-16" /></span>
              <span aria-hidden="true" className="grid size-10 place-items-center rounded-full border border-sand text-espresso transition-colors duration-300 group-hover:border-botanical group-hover:bg-botanical group-hover:text-espresso"><ArrowUpRight className="size-5 rtl:-scale-x-100" /></span></span>
            <span className="mt-auto block pt-8 text-xl font-bold leading-tight lg:text-[1.35rem]">{c[k.id].name}</span>
            <span className="mt-2 block text-base text-soft transition-colors group-hover:text-mint">{t("nav.products")}: <b className="font-semibold">{inCategory(k.id).length}</b></span></Link></li>))}</ul>
      </section>

      <section className="bg-sand/45 py-20 lg:py-28"><div className="wrap"><div className="grid gap-6 lg:grid-cols-2"><h2 className="h-xl">{h.finished.h}</h2><p className="measure">{h.finished.p}</p></div>
        <div className="mt-12"><Rail>{["rosemary-shampoo", "orange-blossom-conditioner", "castor-oil-hair-serum", "argan-hair-elixir", "shea-honey-hair-mask", "red-clay-hair-mask"].map((id) => <ProductTile key={id} p={byId(id)} ratio="aspect-[4/5]" />)}</Rail></div></div></section>

      <section className="wrap py-20 lg:py-28"><h2 className="h-xl max-w-3xl">{h.oils.h}</h2><p className="measure mt-4">{h.oils.p}</p>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-start"><Table head={h.oils.cols} caption={h.oils.h} rows={h.oils.rows.map(([id, a, b, d]) => [<Link key={id} href={product(id)} className="tlink">{name(id)}</Link>, a, b, d])} />
          <div className="relative aspect-square overflow-hidden rounded-[24px] lg:sticky lg:top-28"><Image src="/images/products/argan-oil.webp" alt={t("a11y.photo", { name: name("argan-oil") })} fill sizes="(min-width:1024px) 600px, 92vw" className="object-cover" /></div></div>
        <Link href={cat("oils")} className="btn btn-line mt-10">{c.oils.name}</Link></section>

      <section className="on-dark bg-espresso text-ivory"><div className="wrap grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28"><div><h2 className="h-xl">{h.masks.h}</h2><p className="measure mt-5 text-lg">{h.masks.p}</p><Link href={cat("masks")} className="btn btn-dark mt-8">{c.masks.name}</Link></div>
        <div className="grid grid-cols-2 gap-5">{["shea-honey-hair-mask", "red-clay-hair-mask"].map((id, i) => <Link key={id} href={product(id)} className={`card-dark group block ${i ? "mt-12" : ""}`}><span className="relative block aspect-[4/5] overflow-hidden"><Image src={byId(id).images[0].src} alt={t("a11y.photo", { name: name(id) })} fill sizes="(min-width:1024px) 340px, 46vw" className="object-cover" /></span><span className="block p-4 text-lg font-bold">{name(id)}</span></Link>)}</div></div></section>

      <section className="wrap grid items-center gap-12 py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-16 lg:py-28"><div><h2 className="h-xl">{h.pair.h}</h2><p className="measure mt-5 text-lg">{h.pair.p}</p></div><ProductRow flush ids={["rosemary-shampoo", "orange-blossom-conditioner"]} /></section>

      <section className="bg-sand/45 py-20 lg:py-28"><div className="wrap"><div className="grid gap-6 lg:grid-cols-2"><h2 className="h-xl">{h.powders.h}</h2><p className="measure">{h.powders.p}</p></div>
        <div className="mt-12"><Rail>{["sidr-powder", "ghassoul-clay", "henna-powder", "indigo-powder", "neutral-henna"].map((id) => <ProductTile key={id} p={byId(id)} ratio="aspect-[4/5]" />)}</Rail></div></div></section>

      <section className="bg-white py-20 lg:py-28"><div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16"><div><h2 className="h-xl">{h.scalp.h}</h2>{h.scalp.p.map((p) => <p key={p} className="measure mt-5 text-lg">{p}</p>)}</div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]"><Image src="/images/products/sidr-hydrosol.webp" alt={t("a11y.photo", { name: name("sidr-hydrosol") })} fill sizes="(min-width:1024px) 640px, 92vw" className="object-cover" /></div></div>
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-16"><ProductRow flush ids={["peppermint-hydrosol", "sidr-hydrosol"]} />
          <div><h2 className="h-lg">{h.heritage.h}</h2>{h.heritage.p.map((p) => <p key={p} className="measure mt-4">{p}</p>)}
            <h2 className="h-lg mt-10">{h.benefits.h}</h2><p className="measure mt-4">{h.benefits.p}</p><Link href={en ? "/benefits" : "/products"} className="tlink mt-4 inline-block">{en ? t("nav.benefits") : t("nav.products")}</Link></div></div></div></section>

      <section className="wrap grid gap-14 py-20 lg:grid-cols-[1.2fr_1fr] lg:py-28"><div><h2 className="h-xl">{h.label.h}</h2><p className="measure mt-5 text-lg">{h.label.p}</p><ul className="measure mt-6 list-disc space-y-2 ps-5 marker:text-botanical">{h.label.list.map((x) => <li key={x}>{x}</li>)}</ul><Link href="/private-label" className="btn btn-dark mt-8">{t("nav.privateLabel")}</Link></div>
        <div className="space-y-12 lg:pt-3"><div><h2 className="h-lg">{h.wholesale.h}</h2><p className="mt-4">{h.wholesale.p}</p><Link href="/wholesale" className="tlink mt-4 inline-block">{t("nav.wholesale")}</Link></div><div><h2 className="h-lg">{h.quality.h}</h2><p className="mt-4">{h.quality.p}</p><Link href="/quality" className="tlink mt-4 inline-block">{t("nav.quality")}</Link></div></div></section>

      <section className="bg-sand/45 py-20"><div className="wrap"><h2 className="h-xl">{h.honest.h}</h2><dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">{h.honest.items.map(([a, b]) => <div key={a}><dt className="h-md font-semibold">{a}</dt><dd className="mt-2 measure">{b}</dd></div>)}</dl></div></section>

      {en && <section className="wrap py-20 lg:py-28"><h2 className="h-xl">{h.journal.h}</h2><p className="measure mt-4">{h.journal.p}</p><ul className="mt-10 border-b border-sand">{articles.slice(0, 4).map((a) => <li key={a.slug} className="border-t border-sand"><Link href={{ pathname: "/blog/[slug]", params: { slug: a.slug } }} className="group grid gap-2 py-6 lg:grid-cols-[1fr_1.2fr] lg:gap-10"><span className="text-xl font-medium leading-snug group-hover:underline underline-offset-4">{a.title}</span><span className="text-soft">{a.metaDescription}</span></Link></li>)}</ul></section>}

      <section className={`wrap grid gap-10 pb-24 lg:grid-cols-[1fr_1.7fr] ${en ? "" : "pt-20"}`}><h2 className="h-xl">{h.faqH}</h2><Faq items={h.faq} /></section>
      <section className="hero-bg on-dark relative mt-10 overflow-hidden rounded-t-[2rem] text-ivory lg:rounded-t-[3.5rem]"><Aurora /><div className="wrap relative py-24 text-center"><h2 className="h-xl mx-auto max-w-3xl">{h.final.h}</h2><p className="measure mx-auto mt-5 text-lg text-mint">{h.final.p}</p><Link href="/contact" className="btn btn-dark mt-8">{h.ctaSecondary}</Link></div></section>
    </>
  );
}
