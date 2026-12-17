/** Category and routine-step icons (Flaticon line set supplied by the owner). Painted through a CSS mask so they take the surrounding text colour. */
const FILES = new Set(["shampoos", "conditioners", "masks", "serums", "sprays", "oils", "powders", "hydrosols", "colour"]);
export function CategoryIcon({ id, className }: { id: string; className?: string }) {
  if (!FILES.has(id)) return null;
  const u = `url(/icons/${id}.png)`;
  return <span aria-hidden="true" className={`inline-block bg-current ${className ?? ""}`} style={{ WebkitMaskImage: u, maskImage: u, WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskPosition: "center", maskPosition: "center" }} />;
}
