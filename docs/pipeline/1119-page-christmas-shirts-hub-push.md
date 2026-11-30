status: LIVE
lane: A
type: redo
id: 1119
slug: christmas-shirts
kd: 58
push: R0
---
## christmas-shirts hub page push (R0 item 5, hub before the December peak; $0, outside the 6-a-day cap)
Keyword: christmas shirts 33,100 / KD 58 (RankHero, the collections.ts entry; R2.3 example; not re-measured this run, log the source date). KD over 50 = hub pages only (R2.2): this is the hub. Never pushed; 77 live. Last known position: unknown.
Do (copy and links only in src/data/collections.ts: edit the entry in place, keep every true line; never delete true copy):
0. **Fact-check (R8.6):** count ACTIVE products (Admin GraphQL; director count 2026-11-29 14:16 UTC: 77 ACTIVE). Fix every count in title, meta and intro. Name only lines you can read on live products.
1. **SEO title, 60 max:** "Christmas Shirts" first, then the depth and one real hook. Prices only in a Dec-1-true form (`[[ ]]` or "$X through November 30, then $Y"). Meta 155 max.
2. **Answer-first intro (2-3 sentences):** live count, men's / women's / unisex / funny / vintage split, the blank, printed to order, order-by in the `{{before||after}}` cutoff form, one free size exchange.
3. **Hub sections (this page's job is routing):** one short H2 per spoke with 2-3 real designs and a link: /christmas-shirts-for-women/, /christmas-shirts-for-men/, /funny-christmas-shirts/, /christmas-sweatshirts/, /christmas-sweatshirts-for-men/, /hoodies/christmas-hoodies/, and the family-set long sleeves if live. Each spoke's head term appears only as its link label, never claimed here (R2.8). Every link curl 200 and not noindexed.
4. **FAQs to 8+** (40-60 words, facts only, all in FAQPage): price (`[[ ]]`), sizes, order-by (cutoff form), matching family shirts, men's vs women's fit (3001 unisex vs 6400 relaxed, only if live here), wash care, size exchange. Head phrase at most 3 times.
Done when: astro build passes in normal, PRICE_DATE=2026-12-02 and PRICE_DATE=2026-12-06 modes (no sale price or ⟦ ⟧ left on Dec 2; no order-by-Dec-4 claim on Dec 6), audit 0 errors, page 200, log lists every changed file.
---
## Log
- 2026-11-29 14:16 UTC director: brief written, READY ($0). Never-pushed Christmas hub, 77 live, before its December peak.
- 2026-11-30 13:31 UTC [B] built REVIEW: collections.ts christmas-shirts entry only. Fact-check Admin API: 77 ACTIVE (51 women's, 14 unisex, 12 men's; 75 tees + 2 long sleeves). Title 56 chars, new intro, 5 hub sections linking 6 spokes (all dist 200), FAQs 5 to 9 (all in FAQPage, 10 Question nodes), prices in [[ ]], order-by in {{ }}. Builds pass normal / PRICE_DATE 12-02 / 12-06, 0 ⟦, no 24.99 on 12-02, no Dec 4 on 12-06. Audit not run (not in admin-json snapshot). KD 33,100/58 from RankHero 2026-10-09; last position unknown.
- 2026-11-30 14:45 UTC director: LIVE. Re-checked: builds normal / PRICE_DATE 2026-12-02 / 2026-12-06 (0 ⟦, no $24.99 on Dec 2, no Dec 4 promise on Dec 6, 10 Question nodes), live page 200 with every product and spoke link 200, outdoor designs confirmed unisex, full audit 825 products 0 errors. One fix: the Dec meta read '...art. $29.99. Free size exchange.', now 'Tees [[$24.99 through Nov 30||$29.99]]. Size swap free.' (152 chars). Last known position: unknown.
