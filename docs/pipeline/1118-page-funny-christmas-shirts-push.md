status: LIVE
lane: A
type: redo
id: 1118
slug: funny-christmas-shirts
kd: 58
push: R0
---
## funny-christmas-shirts page push (R0 item 5, slogan-first hub per R9.11, before the December peak; $0, outside the 6-a-day cap)
Keyword: funny christmas shirt 8,100 / KD 58 (RankHero 2026-10-15, R3.6 table; not re-measured this run, log the source date). KD over 50 is allowed here only because this is a hub page (R2.2) with real depth (33 live, R9.11 needs 12+). Never pushed; December is its peak. Last known position: unknown.
Do (copy and links only in src/data/collections.ts: edit the entry in place, keep every true line; never delete true copy):
0. **Fact-check (R8.6):** count ACTIVE products (Admin GraphQL `collectionByIdentifier`; director count 2026-11-29 14:16 UTC: 33 ACTIVE, tees and long sleeves). Fix every count in title, meta and intro. Name only printed lines you can read on a live product here.
1. **SEO title, 60 max:** "Funny Christmas Shirts" first, then 1-2 real printed lines as the hook (R9.11: AI answers quote slogans word for word). Prices only in a Dec-1-true form: "$X through November 30, then $Y" or `[[sale||December]]` with a sentence around the December price. Meta 155 max naming 2-3 real lines.
2. **Answer-first intro (2-3 sentences):** live count, the blanks (3001 tee, plus the long sleeves), who it is for, printed to order, the order-by line in the `{{before||after}}` cutoff form, one free size exchange with nothing to mail back.
3. **Sections:** one H2 per crowd with 3-4 real lines each and product links (his: Define Naughty, Light Show Manager, Drew Your Name. Panicked., Some Assembly Regretted; hers: Sleigh Queen, Jolly-ish, Sorry, I'm Booked Until January, I'm the Gift, No Returns; for the dog and cat people: Cat Allegedly., the French Bulldog tees, Capybara I'm Not Stuck, I'm Decorated). One H2 'Office party and white elephant' (White Elephant Champion, We Said No Gifts, Card Photo Survivor). One H2 linking /christmas-shirts-for-men/, /christmas-shirts-for-women/, /christmas-sweatshirts-for-men/, /hoodies/christmas-hoodies/. Every link curl 200 and not noindexed. Never claim a product page's own primary (docs/product-keyword-map.json, R2.8).
4. **FAQs to 8+** (40-60 words, facts only, first sentence answers, all in FAQPage): price (`[[ ]]` form), sizes, office-party safe, order-by (cutoff form), family/couple matching, wash care, size exchange. Head phrase at most 3 times.
Done when: astro build passes in normal, PRICE_DATE=2026-12-02 and PRICE_DATE=2026-12-06 modes (Dec 2: no sale price, no price raised twice, no ⟦ ⟧ left; Dec 6: no order-by-Dec-4 claim), audit 0 errors, page 200, log lists every changed file.
---
## Log
- 2026-11-29 14:16 UTC director: brief written, READY ($0). Never-pushed Christmas hub with 33 live, before its December peak.
- 2026-11-29 22:15 UTC [B]: built. 33 ACTIVE confirmed via Admin API (31 tees + 2 long sleeves); hoodie claims (Define Naughty, Light Show Manager) checked against /hoodies/christmas-hoodies/ in Shopify. collections.ts only: title/meta, intro with [[ ]] and {{ }} cutoff, sections For him / For her / Dog and cat people / Office party and white elephant / More Christmas shirts (all product links are live handles), When to order and price/sweatshirt FAQs in [[ ]] form, FAQs 4+2 to 8 (order-by cutoff, sizes, family, wash). Dropped the unverified 'up to 5XL'. Build passes normal, 2026-12-02 (no 24.99/34.99, 0 ⟦), 2026-12-06 (no December 4, 0 ⟦); audit 0 errors; fal $0. Position unknown.
- 2026-11-29 23:24 UTC director: LIVE. Read the collections.ts diff: 33 live, every product link curled 200 (Some Assembly Regretted, Card Photo Survivor, Booked Until January, Capybara), Dough Ho Ho / Snow Problem on the live grid; [[ ]] / {{ }} forms; Dec 2 and Dec 6 builds 0 ⟦. Position unknown.
