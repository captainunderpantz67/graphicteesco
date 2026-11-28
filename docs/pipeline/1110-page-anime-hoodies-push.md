status: LIVE
lane: C
type: redo
id: 1110
slug: anime-hoodies
kd: 38
push: R0
---
## anime-hoodies page push (R0 item 5 + card order (3), $0, outside the 6-a-day cap)
Keyword: anime hoodie 22,200 / KD 38 (KD 36-50 band: R2.2 needs 6+ designs and 400+ words of page copy; 10 live) (RankHero, the collections.ts entry; not re-measured this run, RankHero answers nothing unattended, so log the source date). Page live at /hoodies/anime-hoodies/ as a generic niche() template. Never had a push. Last known position: unknown.
Do (copy and links only in src/data/collections.ts: wrap the niche() call in an override the way #1102/#1103 did; never delete true copy):
0. **Fact-check (R8.6):** count ACTIVE products (Admin GraphQL `collectionByIdentifier`); under 6 live, set PARKED and log the count. Every printed line, blank (as really on the grid), color, size and price named must be on a live product here. Name only lines you can see in the print. **Zip-ups carry the big print on the back and a small stitched left-chest mark; never write that a zip's design is embroidered (director 2026-11-27, fixed on #1102 and #1103).**
1. **SEO title, 60 max:** the head phrase first, then the hook from 1-2 real printed lines. Prices only in a Dec-1-true form: "$X through November 30, then $Y", or `[[sale text||December text]]` with the December side in December prices. Meta 155 max naming 2-3 real lines.
2. **Answer-first intro (2-3 sentences):** live count, the blanks really on the grid, who it is for, printed to order, the Christmas order-by line in the `{{before||after}}` cutoff form, one free size exchange with nothing to mail back.
3. **Sections:** one H2 on the art (original 80s/90s cel-style characters we drew; never name a real series or character, R4.6) naming 2-3 live designs; one H2 linking /anime-shirts/ and /hoodies/y2k-hoodies/ with 2-3 live designs. Every link curl 200 and not noindexed. Page copy reaches 400+ words.
4. **FAQs to 8** (40-60 words, facts only, first sentence answers, all in FAQPage): fit, sizing, care, colors, price, gift timing, size exchange, and 'are these from a real anime?' (answer: original characters, no licensed series). Head phrase at most 3 times; never another page's primary (docs/product-keyword-map.json).
Done when: astro build passes in normal, PRICE_DATE=2026-12-02 and PRICE_DATE=2026-12-06 modes (Dec 2: no sale price and no price raised twice; Dec 6: no order-by-Dec-4 claim), audit 0 errors, page 200, log lists every changed file.
---
## Log
- 2026-11-27 23:40 UTC director: brief written, READY ($0). Never-pushed page with 6+ live (Admin count 2026-11-27: 10 live); every never-pushed KD-35-or-under page left is under 6 live (cropped graphic tees 5, half-zip pullovers 5, capybara hoodies 5).
- 2026-11-28 17:30 UTC [B]: built, REVIEW. collections.ts only: new title/meta, answer-first intro, 2 H2s (original cel art; anime shirts + Y2K hoodies links), 6 added FAQs (8 total), 10 live ACTIVE facts from Admin read, zip not called embroidered. astro build passes normal, 2026-12-02, 2026-12-06; Dec 6 has no Dec 4 claim; page about 3,400 words incl. chrome.
- 2026-11-28 23:35 UTC director: LIVE. Read in 3 builds (normal, Dec 2, Dec 6; Dec 2 meta 'from $44.99', zip $62.99, Dec 6 cutoff swapped). Facts re-read in Shopify (Main Character, Background Energy cropped S-2XL, Kaiju Naps zip prints DESTROYER OF CITIES, LOVER OF NAPS on the back, Gold Is Overrated pullover). Fixed (R8.6): intro said every blank runs from S (the heavyweight starts at XS, the cropped stops at 2XL) -> 'sizes up to 3XL (some go to 5XL)'. Position unknown.
