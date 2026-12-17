import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/webp"], qualities: [75, 85] },
  async redirects() {
    return [
      { source: "/en/request-quote", destination: "/en/contact", permanent: true },
      { source: "/fr/demande-de-devis", destination: "/fr/contact", permanent: true },
      { source: "/es/pedir-presupuesto", destination: "/es/contacto", permanent: true },
      { source: "/ar/request-quote", destination: "/ar/contact", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
    ] }];
  },
};
export default withNextIntl(nextConfig);
