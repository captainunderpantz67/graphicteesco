---
status: LIVE
lane: W
type: article
cluster: christmas
keyword: funny secret santa gifts
volume: 18100
kd: 10
slug: funny-secret-santa-gifts
---
## Funny Secret Santa Gifts: Five Joke Crewnecks for Any Name You Draw
- `draft: true`, `cluster: 'christmas'` in src/data/guides.ts, appended at the end of allGuides. 5 pick groups (White Elephant Champion, Card Photo Survivor, Define Naughty, Resting My Eyes, It Looked Smaller at the Farm, all crewnecks), 5 sections, 6 FAQs, roughly 1,100 words.
- Keyword: "funny secret santa gifts" 18,100 / KD 10 (measured 2026-10-18 per docs/product-keyword-map.json). NOT re-pulled this run (RankHero returned 403 unattended). Editorial gift phrase, guide target only (R2.10). Product #617 claims it as a copy phrase; no collection or guide targets it. Director: confirm the keyword.
- Picks (all ACTIVE, every handle in src/data/fresh-designs.json, checked by the writer; none leads another guide): mens-christmas-white-elephant-champion-crewneck-sweatshirt, unisex-christmas-card-photo-survivor-crewneck-sweatshirt, unisex-christmas-define-naughty-crewneck-sweatshirt, mens-christmas-resting-my-eyes-crewneck-sweatshirt, mens-christmas-it-looked-smaller-at-the-farm-crewneck-sweatshirt. Art, colors, sizes, fabric and prices from live Shopify Stories read 2026-12-01. The same designs appear as tee picks in other guides; the crewneck handles are different products.
- Price ($34.99 through Nov 30, $39.99 from Dec 1) and order-by lines use the [[..||..]], {{..||..}} and Dec 4 forms so price.ts reprices them.
- Links: /guides/ secret-santa-gifts-for-men, white-elephant-gifts, guy-gifts, cheap-christmas-gifts, christmas-gifts-for-coworkers, funny-mens-christmas-shirts; /christmas-shirts-for-men/, /christmas-sweatshirts/, /shipping-returns/. FAQ questions are not from PAA/GSC.
- `npx astro build`: passes (drafts are not built).
## Log
- 2026-12-01 UTC writer: drafted.
- 2026-12-01 23:20 UTC director: LIVE (draft line removed). Keyword confirmed: funny secret santa gifts 18,100 / KD 10 is a gift phrase, so a guide is its right owner (R2.10); moved it off #617's claimed list in docs/product-keyword-map.json so only this page claims it (R2.8). Picks checked on the Storefront API: all 5 for sale, colors and S-3XL sizes match the copy. Fixed before LIVE (R8.6): (1) a single crewneck under $45 ships for $8.79, not $4.95 (/shipping-returns/), 2 places; (2) plain '$39.99 from December 1' prose was raised to $44.99 by price.ts in the December build, so the 3 price lines are now [[sale||December]] pairs (Dec build reads $39.99, 0 sale prices); (3) the 3 order-by-Dec-4 sentences wrapped in {{before||after}} (PRICE_DATE=2026-12-06 build reads 'Ordering after December 4 may miss Christmas delivery.'). Builds pass in both modes, 0 leftover markers, FAQPage present, in the sitemap; all 5 product and 6 sibling-guide links 200. Article 1 of 2 for Dec 1 Chicago.
