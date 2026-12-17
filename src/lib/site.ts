export const site = {
  name: "Moroccan Hair Products",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://moroccanhairproducts.com").replace(/\/$/, ""),
  operator: "Moroccan Organica",
  city: "Marrakesh",
  email: "contact@moroccanhairproducts.com",
  phone: "+212 726-864565",
  whatsapp: "https://wa.me/212726864565",
};
export const indexable = process.env.ALLOW_INDEXING === "true";
