import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
export default function NotFound() { const t = useTranslations(); return <div className="wrap py-28"><h1 className="h-xl">{t("nf.title")}</h1><p className="measure mt-4 text-xl">{t("nf.text")}</p><Link href="/products" className="btn btn-dark mt-8">{t("q.browse")}</Link></div>; }
