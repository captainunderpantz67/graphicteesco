status: LIVE
lane: B
type: redo
id: 1112
slug: fishing-t-shirts
kd: 46
push: R0
---
## fishing-t-shirts page push (R0 item 5 + card order (3), $0, outside the 6-a-day cap)
Keyword: fishing t shirts 6,600 / KD 46 (KD 36-50 band: R2.2 needs 6+ designs and 400+ words of page copy; 10 live, 1 DRAFT not counted) (RankHero, the collections.ts entry; not re-measured this run, RankHero answers nothing unattended, so log the source date). Page live at /fishing-t-shirts/ as a generic niche() template, 200 and indexable. Never had a push. Last known position: unknown.
Do (copy and links only in src/data/collections.ts: wrap the niche() call in an override the way #1102/#1108 did; never delete true copy):
0. **Fact-check (R8.6):** count ACTIVE products (Admin GraphQL `collectionByIdentifier`); under 6 live, set PARKED and log the count. Every printed line, blank, color, size and price named must be on a live product here (tees are Bella+Canvas 3001, 4.2 oz; women's relaxed tees 6400; read the product copy, never guess a weight). Name only lines you can see in the print.
1. **SEO title, 60 max:** the head phrase first, then the hook from 1-2 real printed lines. Prices only in a Dec-1-true form: "$X through November 30, then $Y", or `[[sale text||December text]]` with the December side in December prices (tees $29.99). Meta 155 max naming 2-3 real lines.
2. **Answer-first intro (2-3 sentences):** live count, the blanks really on the grid, who it is for, printed to order, the Christmas order-by line in the `{{before||after}}` cutoff form, one free size exchange with nothing to mail back.
3. **Sections:** one H2 on the funny lines vs the outdoor scenes (who each is for: dad, the fisherman's wife, the lake-weekend crowd), naming 2-3 live designs; one H2 linking /hoodies/fishing-hoodies/ (pushed #1102) and the fishing gift guides already live (check guides.ts for the slugs) with 2-3 live designs. Every link curl 200 and not noindexed. Page copy reaches 400+ words.
4. **FAQs to 8** (40-60 words, facts only, first sentence answers, all in FAQPage): fit, sizing, care, colors, price, gift timing (Christmas), size exchange, and 'is there a matching fishing hoodie?' (only if a live hoodie shares the art; else 'are these good gifts for a fisherman?'). Drop any template FAQ that contradicts the new answers or talks about another garment (the #1108 fix). Head phrase at most 3 times; never another page's primary (docs/product-keyword-map.json).
Done when: astro build passes in normal, PRICE_DATE=2026-12-02 and PRICE_DATE=2026-12-06 modes (Dec 2: no sale price and no price raised twice; Dec 6: no order-by-Dec-4 claim), audit 0 errors, page 200, log lists every changed file.
---
## Log
- 2026-11-28 14:45 UTC director: brief written, READY ($0). Never-pushed KD 36-50 page with 6+ live (Admin count 2026-11-28: 10 live, 1 DRAFT not counted).
- 2026-11-28 UTC [B]: built, REVIEW. Only src/data/collections.ts changed (niche() wrapped in an override: title, meta, intro, 2 sections, 7 added FAQs = 8 total with the template one). Fact-check: 10 ACTIVE, 1 DRAFT (Knot Today) not counted, all $24.99; printed lines read from product copy. astro build passes normal, PRICE_DATE=2026-12-02, 2026-12-06 (Dec 6: no order-by-Dec-4, no 24.99/34.99); page ~1,800 words incl. grid; links /hoodies/fishing-hoodies/, gifts-for-fishermen, fishing-gifts-for-dad, fishing-shirts-for-men built, not noindexed. Source for kd/volume: RankHero collections.ts entry, not re-measured. Dropped brief's 'best funny fishing shirts' guide link: no built route. Seo audit: no ERROR lines for this page.
- 2026-11-28 23:35 UTC director: LIVE after 2 fixes (R8.6). (1) Section said Lake Life and Sunrise Strike 'skip the joke': Sunrise Strike prints TECHNICALLY STILL FISHING, so it now names that joke and Lake Life alone keeps the scene. (2) FAQ said Casting Doubt is also on the fishing hoodies: no Casting Doubt hoodie exists; now Reel Talk, Lake Life and Out-Fished Him. Again. (all live in /hoodies/fishing-hoodies/). Read in 3 builds. Position unknown.
