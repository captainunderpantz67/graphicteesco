status: LIVE
lane: B
type: redo
id: 1121
slug: embroidered-sweatshirts
kd: 56
push: R0
---
## embroidered-sweatshirts page push (R0 item 5, style hub before the December gift peak; $0, outside the 6-a-day cap)
Keyword: embroidered sweatshirt 12,100 / KD 56 (RankHero, the collections.ts entry and R11.5 table, 2026-10-16; not re-measured: RankHero answers nothing unattended, log the source date). KD over 50 is allowed only because this is a style hub (R2.2, R11.6) with real depth: 28 ACTIVE (director count 2026-11-29 23:40 UTC, crewnecks, hoodies and cropped hoodies, all real Printful embroidery). Never pushed; sweatshirt searches peak in December. Last known position: unknown.
Do (copy and links only in src/data/collections.ts: edit the entry in place, keep every true line; never delete true copy):
0. **Fact-check (R8.6, R4.8):** count ACTIVE products (Admin GraphQL `collectionByIdentifier`). Fix every count in title, meta and intro. Name only stitched lines you can read on a live product here. Facts only from the Printful spec and the products: center-chest stitch on Gildan 18000/18500 is about 4 x 4 in (R4.8 true scale: never say "large" or "full chest"), wrist-cuff words where a product has one, printed back-neck logo. Never call a printed item embroidered.
1. **SEO title, 60 max:** "Embroidered Sweatshirts" first, then 1-2 real stitched lines (e.g. Per My Last Email, Overthinkers Club, Merry-ish). Prices only in a Dec-1-true form: "$X through November 30, then $Y" or `[[sale||December]]` (embroidered crewneck = crewneck price + $5 per R12.1; read the live variants, do not compute). Meta 155 max.
2. **Answer-first intro (2-3 sentences):** live count, which blanks (crewneck, pullover hoodie, cropped hoodie), what "embroidered" means here (real thread, small chest motif about 4 in, some with a cuff word), stitched to order, the order-by line in the `{{before||after}}` cutoff form, one free size exchange with nothing to mail back.
3. **Sections:** "Embroidered crewnecks" and "Embroidered hoodies" (3-4 real designs each with product links), "Christmas embroidered sweatshirts" (Merry-ish, Excused From Small Talk, Extra Marshmallows), "How embroidery wears and washes" (inside out, cold, no iron on the stitch; thread does not crack or peel like print). One H2 linking /graphic-sweatshirts/ if indexable, /hoodies/embroidered-hoodies/ if indexable, /christmas-shirts-for-women/ and /hoodies/christmas-hoodies/. Every link curl 200 and not noindexed. Never claim a product page's own primary (docs/product-keyword-map.json, R2.8).
4. **FAQs to 8+** (40-60 words, facts only, first sentence answers, all in FAQPage): real embroidery vs print, stitch size (4 in, honest), price (`[[ ]]` form), sizes, wash care, order-by (cutoff form), gift fit, size exchange. Head phrase at most 3 times.
Done when: astro build passes in normal, PRICE_DATE=2026-12-02 and PRICE_DATE=2026-12-06 modes (Dec 2: no sale price, no price raised twice, no ⟦ ⟧ left; Dec 6: no order-by-Dec-4 claim), audit 0 errors, page 200, log lists every changed file.
---
## Log
- 2026-11-29 23:26 UTC director: brief written, READY ($0). Never-pushed style hub with 28 live before its December peak; all Christmas pages are now pushed (#1115-#1119).
- 2026-11-30 UTC [B] built, REVIEW: collections.ts embroidered-sweatshirts entry rewritten (28 live: 14 crewnecks, 12 hoodies, 2 cropped; Admin API 2026-11-30; volume/KD source RankHero 2026-10-16; 9 FAQs; links curl 200 and indexable; build passes normal/Dec2/Dec6, 0 ⟦; Dec 6 drops order-by). Position unknown. fal $0.
- 2026-11-30 23:25 UTC director: APPROVED, LIVE. Counts (14/12/2), prices and sizes checked in Shopify; one fix: sizes FAQ said 'up to 3XL or 4XL' (live: S-3XL on most, 2 hoodies to 5XL, cropped S-2XL), rewritten (R8.6). Page 200. Position unknown.
