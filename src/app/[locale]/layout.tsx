import "../globals.css";
import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ScrollFx } from "@/components/ScrollFx";
import { JsonLd } from "@/components/ui";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { site } from "@/lib/site";

export const metadata: Metadata = { metadataBase: new URL(site.url) };
export const viewport: Viewport = { themeColor: "#1f3326" };
export const dynamicParams = false;
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} data-scroll-behavior="smooth">
      <body>
        <NextIntlClientProvider>
          <Header slugs={[...products, ...categories].map((x) => x.slug)} />
          <main id="main">{children}</main>
          <Footer />
          <ScrollFx /><WhatsAppButton />
        </NextIntlClientProvider>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", "@id": `${site.url}/#org`, name: site.operator, url: site.url, email: site.email, telephone: site.phone, address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "MA" } }} />
      </body>
    </html>
  );
}
