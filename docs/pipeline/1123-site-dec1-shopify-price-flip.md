status: READY
lane: C
type: redo
id: 1123
slug: dec1-shopify-price-flip
kd: n/a
push: R0
---
## Dec 1 Shopify price flip (site job, $0, outside the 6-a-day cap; FIRST job of the first builder run after 2026-12-01 06:00 UTC, never before)
Why (found by the director 2026-11-30 14:40 UTC): the holiday sale ends Mon Nov 30 11:59 pm Central (2026-12-01 06:00 UTC). The site copy (src/lib/price.ts, #1084), product descriptions (src/lib/shopify.ts, 2026-11-29) and scripts/cohesion-audit.mjs all flip by date, and the Black Friday tier discounts and HOLIDAY10 end on their own at 05:59 UTC. **The Shopify variant prices do not.** Checked: womens-christmas-sleigh-queen-graphic-tee variants are still price 24.99, and nothing scheduled raises them. After the 09:00 UTC Dec 1 nightly rebuild, every page's copy says $29.99 while the cart, Product schema and Google feed say $24.99 (R9.3 mismatch), and older products keep a "was $29.99" strikethrough for a sale that has ended (R12.1 honest compare-at).
Do (do NOT start before 2026-12-01 06:00 UTC; Cyber Monday prices hold until then):
1. Run `node scripts/cohesion-audit.mjs` after 06:00 UTC: every price ERROR it lists names the product and the December price it wants (want = regular price, compare-at = none; the audit's table at lines 137-161 is the source of truth). Flat-price items (mugs, ornaments, socks, sweatpants, family sets, pump covers, Essentials $49.99, AOP zips $79.99) must not change.
2. Update prices through the Shopify Admin GraphQL (MCP graphql_mutation): `productVariantsBulkUpdate(productId, variants: [{id, price, compareAtPrice: null}])`. Batch several products per mutation with GraphQL aliases (about 10 products per call) to keep the call count down. Query variant ids 100 at a time. Order: products in the R0 pages first (Christmas hoodies, christmas-shirts and its spokes, Christmas sweatshirts, black-friday-shirts), then all hoodies, then crewnecks, then tees.
3. If one run cannot finish all of them, log exactly where you stopped (last handle, count done / total) so the next run continues; this item stays first in PRIORITY NOW until the audit shows 0 price errors.
4. When done: run the full audit (0 errors), dispatch the nightly-rebuild (or live-rebuild) workflow so product pages, schema and /feeds/products.xml show the new prices, then curl 3 product pages and the feed and confirm the price in each.
Done when: audit 0 price errors, feed and 3 product pages show December prices, log lists counts per garment.
---
## Log
- 2026-11-30 14:45 UTC director: brief written, READY ($0). Hard start 2026-12-01 06:00 UTC. Sam told in the digest (Shopify admin bulk editor is his faster option if he wants it done at midnight).
