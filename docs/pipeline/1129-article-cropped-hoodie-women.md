---
status: REVIEW
lane: W
type: article
cluster: cropped
keyword: cropped hoodie women
volume: 18100
kd: 10
slug: cropped-hoodie-women
---
## Cropped Hoodies for Women: Five Original Graphic Designs, How They Fit and What They Cost
- `draft: true`, `cluster: 'cropped'` in src/data/guides.ts, appended at the end of allGuides. 5 pick groups (Politely, No.; Wildly Low Maintenance; Main Character, Background Energy; My Backhand Has Opinions; Desert Bloom), 7 sections, 6 FAQs, roughly 1,000 words.
- Keyword: "cropped hoodie women" 18,100 / KD 10 (measured 2026-10-18 per docs/product-keyword-map.json). NOT re-pulled this run (RankHero returned nothing unattended). The product womens-bookish-plot-twist-cropped-hoodie still claims it in the keyword map, and /hoodies/cropped-hoodies/ owns the head 'cropped hoodie' (40,500 / KD 30). Director: confirm the keyword and move the product claim off Plot Twist (R2.8), as done for funny secret santa gifts.
- Picks (all five handles are in src/data/fresh-designs.json, checked by the writer; none leads another guide, grep 2026-12-02): womens-bunny-cute-not-approachable-cropped-hoodie, womens-floral-wildly-low-maintenance-cropped-hoodie, womens-anime-soft-petals-sharp-opinions-cropped-hoodie, womens-tennis-my-backhand-has-opinions-cropped-hoodie, womens-western-desert-bloom-cropped-hoodie.
- Facts: pick text, fabric (6.5 oz, 52% cotton / 48% polyester), colors and policies read from the LIVE product pages on graphicteesco.com 2026-12-02 (Shopify sign-in was unavailable). Colors stated only where the page or pipeline file confirms them; Politely, No. lists none. Price $44.99 is the sale price and reprices to $49.99 at build (price.ts); order-by lines use the {{..||..}} form.
- Links: /hoodies/cropped-hoodies/, /hoodies/graphic-hoodies-for-women/, /hoodies/western-hoodies/, /anime-shirts/, /cropped-graphic-tees/, /group-shirts/, /shipping-returns/; siblings black-cropped-hoodie, gym-cropped-hoodie, gym-hoodies-for-women, hoodie-sizing, cozy-hoodies, how-to-wash-graphic-tees (all live). Planned, not live: cropped-hoodie-outfits. FAQ questions are not from PAA/GSC.
- Director: the hub link paths and /anime-shirts/ should return 200 (R14.1). Under the 1,000-word floor risk: add one section if you want more.
- `npx astro build`: passes (170 pages; drafts are not built).
## Log
- 2026-12-02 UTC writer: drafted.
