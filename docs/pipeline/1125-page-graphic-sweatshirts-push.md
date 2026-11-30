status: READY
lane: B
type: redo
id: 1125
slug: graphic-sweatshirts
kd: 58
push: R0
---
## graphic-sweatshirts hub page push (R0 item 5, sweatshirt searches peak in December; $0, outside the 6-a-day cap)
Keyword: graphic sweatshirts 12,100 / KD 58 (RankHero, the collections.ts entry; RankHero answers nothing unattended, so not re-measured: log the source date). KD over 50 is allowed only because this is a hub with real depth (R2.2): 153 in the collection (director count 2026-11-30 23:16 UTC, Admin collectionByIdentifier; recount ACTIVE only). Never pushed. Last known position: unknown.
Do (copy and links only in src/data/collections.ts: edit the entry in place, keep every true line; never delete true copy):
0. **Fact-check (R8.6):** count ACTIVE products and split by garment (crewneck, embroidered crewneck, camo AOP sweatshirt, any hoodie in the grid). If the grid holds hoodies, say so honestly or check whether the tag belongs there (R13: mixed grids are an audit ERROR outside /group-shirts/). Name only lines you can read on live products. Facts only from the Printful spec: Gildan 18000, 8 oz, 50/50 fleece (never "garment-dyed" or "Comfort Colors").
1. **SEO title, 60 max:** "Graphic Sweatshirts" first, then 1-2 real printed lines. This runs after Dec 1, so write December prices only (crewneck $39.99 from #1123; read the live variants after #1123 lands, do not compute). Meta 155 max.
2. **Answer-first intro (2-3 sentences):** live count, men's/women's/unisex split, printed to order in 2-5 business days, the order-by line in the `{{before||after}}` cutoff form, one free size exchange with nothing to mail back.
3. **Sections:** "Funny graphic sweatshirts" (3-4 real lines with product links), "Christmas graphic sweatshirts" linking /christmas-sweatshirts/ and /christmas-sweatshirts-for-men/, "Embroidered or printed?" linking /embroidered-sweatshirts/, "Camo" linking /camo-sweatshirts/, one line to /graphic-hoodies-for-men/ and /hoodies/graphic-hoodies-for-women/ if indexable. Every link curl 200 and not noindexed. Never claim a product's own primary (docs/product-keyword-map.json, R2.8) or another page's head term.
4. **FAQs to 8+** (40-60 words, facts only, first sentence answers, all in FAQPage): price (December figure), sizes (read the live options), fabric, fit, wash care (inside out, cold), order-by (cutoff form), gift fit, size exchange. Head phrase at most 3 times.
Done when: astro build passes in normal and PRICE_DATE=2026-12-06 modes (no sale price, no order-by-Dec-4 claim, 0 ⟦ ⟧), audit 0 errors, page 200, log lists every changed file.
---
## Log
- 2026-11-30 23:16 UTC director: brief written, READY ($0). Never-pushed 12,100-search hub with deep stock before its December peak; R0 item 5 (no Search Console from cloud runs, so never-pushed measured pages go first).
