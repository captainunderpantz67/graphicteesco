status: LIVE
lane: C
type: redo
id: 1122
slug: cat-hoodies
kd: 42
push: R0
---
## cat-hoodies page push (R0 item 5 + card order (2) women's cat niche, before the December gift peak; $0, outside the 6-a-day cap)
Keyword: cat hoodie 14,800 / KD 42 (RankHero, the collections.ts entry; not re-measured: RankHero answers nothing unattended, log the source date). KD 36-50 needs depth (R2.2: 6+ designs, 400+ words): 12 in the collection (director count 2026-11-29 23:40 UTC). Never pushed. Page at /hoodies/cat-hoodies/ (200). Last known position: unknown.
Do (copy and links only in src/data/collections.ts: edit the entry in place, keep every true line; never delete true copy):
0. **Fact-check (R8.6):** count ACTIVE products and garments (Admin GraphQL `collectionByIdentifier`). The grid today also holds 2 tees (womens-christmas-cat-allegedly-graphic-tee, mens-cat-dad-cant-cats-on-me-graphic-tee) and 1 crewneck (womens-embroidered-purrsonal-space-cat-crewneck-sweatshirt): a hoodie page must not sell tees (R13.1 garment grid). Remove the cat-hoodies tag from those 3 in Shopify (they keep their other tags), re-count, and only then write the counts. Log what you changed.
1. **SEO title, 60 max:** "Cat Hoodies" first, then 1-2 real printed lines (Oops. Anyway., Not My Turn With the Brain Cell, Knocked It Off. Felt Nothing.). Prices only in a Dec-1-true form (`[[sale||December]]` or "$X through November 30, then $Y"); blanks differ in price, so say "from" with the lowest live price. Meta 155 max.
2. **Answer-first intro (2-3 sentences):** live hoodie count, blanks (pullover, zip-up, cropped, embroidered), who it is for (cat moms, cat dads), printed or stitched to order, the order-by line in the `{{before||after}}` cutoff form, one free size exchange.
3. **Sections:** "For cat moms" and "For cat dads" (real lines with product links), "Christmas cat hoodies" (Cat Allegedly. hoodie), "Pullover, zip-up or cropped?" (fit and price facts from the live variants). One H2 linking /hoodies/graphic-hoodies-for-women/, /hoodies/graphic-hoodies-for-men/, /hoodies/christmas-hoodies/ and the cat tees page if one is live and indexable. Every link curl 200 and not noindexed. Never claim a product page's own primary (docs/product-keyword-map.json: "cat zip up hoodie", "cat mom hoodie", "christmas cat hoodie", "cat christmas hoodie" are product-owned, R2.8).
4. **FAQs to 8+** (40-60 words, facts only, first sentence answers, all in FAQPage): price (`[[ ]]` form), sizes, which blank is warmest, cat-hair-friendly colors (only colors that are live), wash care, order-by (cutoff form), gift for a cat lover, size exchange. Head phrase at most 3 times.
Done when: astro build passes in normal, PRICE_DATE=2026-12-02 and PRICE_DATE=2026-12-06 modes, audit 0 errors, page 200, log lists every changed file and tag.
---
## Log
- 2026-11-29 23:26 UTC director: brief written, READY ($0). Never-pushed KD 42 page with 12 in the grid (9 hoodies) before the gift peak; card order (2) lists women's cat as a thin niche on a big search.
- 2026-11-30 13:32 UTC [B] built REVIEW: collections.ts cat-hoodies entry only. Shopify: removed tag cat-hoodies from mens-cat-dad-cant-cats-on-me-graphic-tee, womens-christmas-cat-allegedly-graphic-tee, womens-embroidered-purrsonal-space-cat-crewneck-sweatshirt (other tags kept); grid now 9 ACTIVE hoodies (5 pullover, 1 cropped, 1 embroidered, 2 embroidered zip). Title 49 chars, new intro, For cat moms/dads, Christmas cat hoodies, blank-comparison sections, 9 FAQs in FAQPage. Builds pass normal/12-02/12-06, 0 ⟦, no 39.99 on 12-02, no Dec 4 on 12-06. Audit not run (no admin-json). Source cat hoodie 14,800/42 RankHero 2026-10-18; last position unknown.
- 2026-11-30 14:45 UTC director: LIVE. Re-checked in Shopify: 9 ACTIVE hoodies, prices (39.99 pullovers, 44.99 cropped + embroidered, 57.99 zips), colors and sizes match the copy; Dec build bumps them to 44.99 / 49.99 / 62.99 (price.ts table). Links 200, full audit 0 errors. One fix (R8.6): the cat-hair FAQ called Storm a light shade; now light Sand, Light Pink, Ash / mid-grey Storm, Dark Heather / dark Navy, Black, Dark Chocolate, Forest Green. Last known position: unknown.
