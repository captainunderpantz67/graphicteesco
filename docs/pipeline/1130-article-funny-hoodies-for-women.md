---
status: REDO
lane: W
type: article
cluster: hoodies
keyword: funny hoodie women
volume: 480
kd: 30
slug: funny-hoodies-for-women
---
## Funny Hoodies for Women: Five Original Designs, What Each Weighs and How It Fits
- `draft: true`, `cluster: 'hoodies'` in src/data/guides.ts, appended at the end of allGuides. 5 pick groups (Expert in Apres, No I Won't Make You One, I Brought You a Sock, Cold Rink Hot Takes, Eight Arms Zero Hugs), 6 sections, 6 FAQs, roughly 1,000 words.
- Keyword: "funny hoodie women" 480 / KD 30 (measured 2026-10-18 per docs/product-keyword-map.json). NOT re-pulled this run (RankHero returned nothing unattended). Weak volume: it was chosen because every stronger hoodie-cluster keyword is owned by a collection or an existing guide (R2.8). Director: confirm or swap the keyword; product womens-funny-already-over-it-kindly-hoodie still claims this phrase in the map.
- Picks (all five handles are in src/data/fresh-designs.json, checked by the writer; none leads another guide, grep 2026-12-02: 0 of 5 appear in guides.ts before this entry except crochet/hockey/apres/golden/octopus = 0): womens-apres-ski-expert-in-apres-hoodie, womens-crochet-no-i-wont-make-you-one-hoodie, womens-golden-retriever-i-brought-you-a-sock-heavyweight-hoodie, womens-hockey-cold-rink-hot-takes-hoodie, womens-octopus-eight-arms-zero-hugs-oversized-hoodie.
- Facts: pick text, fabric weights, blanks' colors and sizes read from the LIVE product pages on graphicteesco.com 2026-12-02 (Shopify sign-in unavailable). Apres-ski, golden retriever and octopus pages give no full art Story, so their text uses the page meta description plus the confirmed colors (apres: burgundy/pink/cream lettering per the FAQ on the page). Prices used: pullover $39.99, heavyweight $49.99, oversized $54.99 as shown on the live pages and the collection intro; prices may reprice at build (price.ts), director please confirm.
- Links: /hoodies/graphic-hoodies-for-women/, /hoodies/heavyweight-hoodies/, /hoodies/oversized-hoodies/, /hoodies/, /group-shirts/, /shipping-returns/; siblings funny-hoodies, thick-hoodies, cozy-hoodies, hoodie-sizing, how-to-wash-graphic-tees, cropped-hoodie-women, aesthetic-hoodies, gym-hoodies-for-women, cute-hoodies-for-women. Planned, not live: funny-hoodies-for-teachers (mentioned in a comment only). FAQ questions are not from PAA/GSC.
- `npx astro build`: passes (170 pages; drafts are not built).
## Log
- 2026-12-02 UTC writer: drafted.
- 2026-12-02 23:30 UTC director: REDO (stays draft: true).
  1. R2.8 / R11.11: 'funny hoodie women' (480 / KD 30) is the only measured phrase of the live product womens-funny-already-over-it-kindly-hoodie; taking it would leave that product with no primary, and the volume is too small to justify the swap. An article needs one measured primary nothing else owns. Pick one from a fresh keyword-gap.py sweep (seeds: funny hoodies for women, sarcastic hoodie women, funny sweatshirts for women) when RankHero answers; if it still returns null, leave this item REDO, do not reuse a claimed phrase.
  2. R8.6: 'The two pullovers in this guide that are 8 oz are Expert in Apres, No, I Won't Make You One and Cold Rink, Hot Takes' names three. Say 'The three pullovers'.
  3. R8.3 (line one true to the art): the Expert in Apres pick says 'a nod to being a beginner at skiing' and no picture; read the art on the live page or the review sheet and name what is drawn, noun by noun. Same for Eight Arms, Zero Hugs ('funny retro art').
  4. R8.6: the price line names three blanks' prices as bare sale figures; the December build raises them, so check the built text reads the live December prices (pullover $44.99, heavyweight $54.99, oversized $59.99) and that no sentence says 'start at' a price no pick has.
  5. The last FAQ answer gives no delivery time (R8.7: give the number); use the 2 to 5 business days print + 3 to 8 business days US shipping wording the other guides use.
