import { useTranslations } from "next-intl";
import { WORLD, WORLD_DOTS } from "@/data/world-map";

/** Dotted world map with animated routes from Marrakesh to each continent. Geography never mirrors, so it stays left-to-right in Arabic. */
export function ShippingMap() {
  const t = useTranslations("ship"); const { w, h, origin, dest } = WORLD; const [ox, oy] = origin;
  return (
    <div className="relative" style={{ direction: "ltr" }}>
    {/* Dots are painted once in their own layer; only the small overlay below animates, so the loop stays cheap. */}
    <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true" className="h-auto w-full"><path d={WORLD_DOTS} stroke="#57c75a" strokeOpacity=".38" strokeWidth="4.2" strokeLinecap="round" /></svg>
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={t("map")} className="absolute inset-0 h-full w-full">
      {dest.map((d, i) => {
        const cx = (ox + d.x) / 2, cy = Math.min(oy, d.y) - Math.hypot(d.x - ox, d.y - oy) * 0.32;
        return <path key={d.id} d={`M${ox} ${oy}Q${cx} ${cy} ${d.x} ${d.y}`} pathLength={1} className="ship-route" style={{ animationDelay: `${i * 0.35}s` }} fill="none" stroke="#c9ecb8" strokeWidth="2" strokeLinecap="round" />;
      })}
      {dest.map((d, i) => (
        <g key={d.id}>
          <circle cx={d.x} cy={d.y} r="5" fill="#57c75a" />
          <circle cx={d.x} cy={d.y} r="5" fill="none" stroke="#57c75a" strokeWidth="2" className="ship-pulse" style={{ animationDelay: `${i * 0.5}s` }} />
          <text x={d.x} y={d.y + (d.id === "oceania" || d.id === "southAmerica" || d.id === "africa" ? 30 : -14)} textAnchor="middle" className="ship-label">{t(d.id)}</text>
        </g>
      ))}
      <circle cx={ox} cy={oy} r="9" fill="#ffffff" /><circle cx={ox} cy={oy} r="9" fill="none" stroke="#ffffff" strokeWidth="2" className="ship-pulse" />
      <text x={ox - 16} y={oy + 6} textAnchor="end" className="ship-label ship-origin">{t("origin")}</text>
    </svg>
    </div>
  );
}
