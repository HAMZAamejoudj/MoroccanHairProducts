# MoroccanHairProducts.com

Requires Node.js 20.9 or newer.

```
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

- Products: `src/data/products/`
- Page text: `src/content/` (one file per language) and `src/content/articles.ts`
- Buttons and labels: `src/messages/`
- Contact details: `src/lib/site.ts`
- Settings: copy `.env.example` to `.env.local`
- Content check: `npm run audit:content` while the site is running

Start with `docs/FINAL-IMPLEMENTATION-REPORT.md`.
