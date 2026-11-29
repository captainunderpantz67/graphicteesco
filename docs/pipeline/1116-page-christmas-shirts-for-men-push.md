status: LIVE
lane: A
type: redo
id: 1116
slug: christmas-shirts-for-men
kd: 10
push: R0
---
## christmas-shirts-for-men page push (R0 item 5 + card order (2) men's/women's Christmas before the Dec peak, $0, outside the 6-a-day cap)
Keyword: christmas shirt men 18,100 (Dec peak 135,000) / KD 10 (RankHero, the collections.ts entry; not re-measured this run, RankHero answers nothing unattended, so log the source date). KD 20 or under (R2.2 first band). Page live at /christmas-shirts-for-men/ with hand-written copy from Oct 17 but never had a Google push; December is its peak. Last known position: unknown.
Do (copy and links only in src/data/collections.ts: edit the entry in place, keep every true line; never delete true copy):
0. **Fact-check (R8.6):** count ACTIVE products (Admin GraphQL `collectionByIdentifier`; director count 2026-11-28 23:30 UTC: 26 ACTIVE). Fix any count in title, meta and intro to the live number. Every printed line, blank, color, size and price named must be on a live product here. Name only lines you can see in the print.
1. **SEO title, 60 max:** the head phrase first, then the hook from 1-2 real printed lines. Prices only in a Dec-1-true form: "$X through November 30, then $Y", or `[[sale text||December text]]` with the December side in December prices. Meta 155 max naming 2-3 real lines.
2. **Answer-first intro (2-3 sentences):** live count, the blank, who it is for, printed to order, the Christmas order-by line in the `{{before||after}}` cutoff form, one free size exchange with nothing to mail back. Replace the loose 'order by early December' lines in the sections and FAQs with the cutoff form (R8.6 deadline dates).
3. **Sections:** keep the six; add one H2 for the office-party and white-elephant shopper naming 2-3 live designs (check the map for an unowned measured phrase like 'office christmas shirt' first; #616 owns it, so link that product rather than claim it); one H2 linking /christmas-sweatshirts-for-men/, /hoodies/christmas-hoodies/ and /funny-christmas-shirts/. Every link curl 200 and not noindexed.
4. **FAQs to 8+** (40-60 words, facts only, first sentence answers, all in FAQPage): keep the 8 that are true (the 'big and tall' answer: tees really run to 4XL or 5XL? check), fix the order-by answer to the cutoff form, add a price FAQ in the [[ ]] form ($24.99 through Nov 30, then $29.99). Head phrase at most 3 times; never another page's primary (docs/product-keyword-map.json).
Done when: astro build passes in normal, PRICE_DATE=2026-12-02 and PRICE_DATE=2026-12-06 modes (Dec 2: no sale price and no price raised twice; Dec 6: no order-by-Dec-4 claim), audit 0 errors, page 200, log lists every changed file.
---
## Log
- 2026-11-28 23:30 UTC director: brief written, READY ($0). Never-pushed Christmas page, KD 10, live before its December peak; every never-pushed KD 36-50 page left is under 6 live (soccer mom 3, baseball mom 3, football mom 4, cropped graphic tees 5, half-zip 5).
- 2026-11-29 13:50 UTC [B]: built. 26 ACTIVE confirmed (25 tees + 1 long sleeve, intro says so). collections.ts only: title/meta, [[ ]] prices and {{ }} order-by in intro, When to order and FAQs, new H2s (office party/white elephant linking Drew Your Name tee, which owns 'office christmas shirt', no phrase claim; more Christmas links to sweaters, hoodies, /funny-christmas-shirts/, all 200), FAQs 8 to 10 (price, order-by). Build passes normal, 2026-12-02 (no 24.99), 2026-12-06 (no December 4); audit 0 errors; fal $0.
- 2026-11-29 14:16 UTC director: reviewed, LIVE. Facts and links re-checked (all 200). Built normal + PRICE_DATE=2026-12-02/06 myself: the Dec build printed '⟦29.99⟧' in the #1116 meta, intro and 2 FAQs and '⟦39.99⟧' in the #1115 intro (price.ts returned early before unlocking a [[ ]] December side when no other $ price was left in the string). Fixed in src/lib/price.ts; rebuilt, 0 ⟦ in all 3 builds. Full audit 823 products 0 errors. Position unknown.
