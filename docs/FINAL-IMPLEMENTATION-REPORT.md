# Implementation report — 17 December 2026

## State
The site is built and works. It is **not ready to launch** and has not been deployed. It is set to noindex.

| Requirement | State |
|---|---|
| Next.js App Router, TypeScript, Tailwind, next-intl, Lucide | Done |
| 16 page types | Done in English |
| Product pages | 21 in four languages, 84 addresses |
| Long product text | English, about 1,080 words on average against a target of 1,800 |
| French, Spanish, Arabic | Complete shorter versions. Long product text, Hair benefits, Solutions and journal not translated |
| Journal | 6 of 15 articles, about 630 words on average against a target of 1,800 |
| Category pages | 8, about 225 words in English against a target of 900. "Hair and scalp care" has no page of its own |
| Search, filters, comparison, gallery, sizes, quantities, quote list | Done |
| Forms | Done. Need your mail server details |
| SEO, sitemap, hreflang, structured data | Done |

Exact counts for each page are in `CONTENT-QUALITY-AUDIT.md`. The remaining text was left unwritten instead of padded.

## Tests actually run
- Production build, TypeScript and ESLint: no errors.
- Crawl of all 169 addresses: status, title, description, canonical, language links, one H1, image text, structured data syntax, and 205 internal links. No problems.
- 32 browser checks in Chromium, all passed (`browser-test-results.json`): every page at phone width, a sample of 29 at tablet and desktop width, image loading on first visit, search, filters, comparison, quote list, language switching, Arabic direction, mobile menu, console.
- Forms: with no mail server the form says the request was not sent and keeps the list. With a local test mail server the message arrived, and only then was success shown.

## Not tested
Safari, Firefox, real phones, screen readers, a real mailbox, Google's rich results test, page speed on a live server.

## Owner checklist
**Before anything else**
- [ ] Choose which site leads on hair (`CROSS-DOMAIN-OVERLAP-AUDIT.md`).
- [ ] Indigo: is the powder green dyeing leaf, or blue pigment? If blue, it should not be sold as hair colour.
- [ ] Remove FDA logos from images on the existing sites. Show organic marks only with a valid certificate.

**Product facts**
- [ ] Data sheets and INCI lists for the shampoo, conditioner, both masks and the spray.
- [ ] Hair spray: conditioning or styling? Alcohol?
- [ ] Shea product: mask or balm? Jar size?
- [ ] Sidr hydrosol species, and the INCI name for Ziziphus lotus.
- [ ] One minimum order per product. The group's sites disagree.
- [ ] Which of the 28 other hair listings to add.

**Photographs**
- [ ] Original files. Five finished-product photos are only 300 pixels wide and the rosemary oil photo 400. Seals were cropped out of others.
- [ ] Confirm you own the rosemary oil photo, which looks like a stock image.
- [ ] Argan and black seed pictures still show "Organic" on the label.

**Launch**
- [ ] Mail server details in `.env.local` (see `.env.example`), then one real test of each form.
- [ ] Native-speaker review of French, Spanish and Arabic.
- [ ] Legal review of Privacy and Terms.
- [ ] Set `ALLOW_INDEXING=true` only after the first decision above.
