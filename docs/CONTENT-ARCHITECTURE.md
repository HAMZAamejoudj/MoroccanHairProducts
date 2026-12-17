# Content architecture

| Cluster | Main page | Product pages | Articles |
|---|---|---|---|
| Hair oils | /collections/hair-oils | argan, jojoba, castor, black seed, coconut, onion, rosemary | argan composition; choosing hair oils |
| Cleansing | /collections/hair-shampoos | rosemary shampoo, ghassoul, sidr | ghassoul |
| Masks | /collections/hair-masks | shea and honey, red clay | mask or conditioner |
| Plant colour and powders | /collections/botanical-hair-powders | henna, indigo, cassia, sidr, ghassoul | henna and indigo |
| Scalp and waters | /collections/hair-hydrosols | sidr, peppermint | – |
| Labels and formulation | /quality | all | reading INCI lists |
| Buying | /private-label, /wholesale, /solutions | all | – |

## Languages
Every product, collection and commercial page exists in English, French, Spanish and Arabic. English product pages carry the long form. The other three carry a shorter, complete version. Hair benefits, Solutions and the journal are English only, and return 404 in other languages instead of showing English text.

To add a translation: fill the matching object in `src/content/<language>.ts` or the product file, then remove the path from `englishOnly` in `src/i18n/routing.ts`.

## Journal: 6 written, 9 to write
Written: argan composition; henna and indigo; ghassoul; mask or conditioner; INCI lists; choosing hair oils.

To write: guide to Moroccan hair care products; castor oil in professional care; rosemary in formulations; sidr identity and use; black seed oil; building a professional collection; buyer's guide to Moroccan hair oils; private label development guide; selecting products for distribution.
