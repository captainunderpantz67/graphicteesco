status: READY
lane: A
type: redo
id: 1030
slug: hoodies/christmas-hoodies
---
## Christmas hoodies page, push 2: from 20 to the top 10 (Sam, 2026-11-08: FIRST job tonight)
Item 1 of docs/backlog/google-push-nov.md is already live (title, 11 H2s, 7 FAQs in the FAQPage schema, 12 guides plus the homepage link here). Don't redo it. This round is what's left.

Where it stands (Search Console, 7 days to Nov 6): `christmas hoodies` position 20.5 (52 impressions, 1 click), `christmas hoodie` 9.2 (25 impressions). Was 25 on Nov 1. The page is the site's top page by impressions (179 in 7 days).

Do (copy and links only, never delete existing copy, per R0 and the never-kill-SEO-text rule):
1. **Order-by line near the top:** the real last day to order for Christmas delivery, from the Printful production and shipping times already in site.ts and the guides (Dec 8 if that is still right). A short line above the grid, not a popup.
2. **Every live Christmas hoodie product links back to this page** in its description (anchor "Christmas hoodies" or "funny Christmas hoodies"), and its first image alt text says "Christmas hoodie". Check all 44 on the page.
3. **Sibling pages link here in the body:** /christmas-shirts/, /funny-christmas-shirts/, /christmas-shirts-for-women/, /christmas-shirts-for-men/, /christmas-sweatshirts/. One natural sentence each, if it is missing.
4. **Search Console queries:** pull this page's queries (last 28 days). For every query at position 11-40 with 3+ impressions that the page doesn't answer yet, add a short answer section or a FAQ (in the schema). No made-up facts.
5. **Title freshness:** test adding the year, e.g. "Christmas Hoodies 2026: Funny Holiday Hoodies for Men & Women" (60 chars max), only if it fits without cutting "Funny".
6. Request indexing is a computer job for Sam's session: add the URL to docs/computer-jobs.md.

Done when: `astro build` passes, the audit has 0 errors, the log notes the new last-known position, and the change is listed in the nightly dashboard.
---
## Log
- 2026-11-08 UTC Claude (Sam's session): queued as tonight's first job, at Sam's request.
- 2026-11-08 21:40 UTC [B]: DONE steps 1 and 3 (order-by line above the grid, FAQ date aligned to Dec 4 margin / Dec 8 last day; body link to /hoodies/christmas-hoodies/ added in christmas-shirts, funny-christmas-shirts, -for-women, -for-men, christmas-sweatshirts). Build passes (verified in a scratch copy: repo node_modules is a symlink to a Mac path). NOT done: step 2 (44 product descriptions + first-image alt via Shopify), step 4 (needs Search Console access, none in this run), step 5 (title year test), step 6 (computer-jobs entry). Left READY for the next run.
- 2026-11-10 [B]: step 6 DONE (computer-jobs entry). Step 2 checked: all 42 live Christmas hoodies lack the /hoodies/christmas-hoodies/ link in descriptions; builder has no Shopify Admin token, only the MCP, so rewriting 42 full descriptions needs a director/Admin-API run (append one sentence + alt 'Christmas hoodie'). Steps 4 and 5 need Search Console. Left READY.
- 2026-11-30 21:40 UTC [B]: step 2 re-checked via Shopify MCP: all 42 active tag:christmas-hoodies products still lack the /hoodies/christmas-hoodies/ link in descriptionHtml (no <a> in any); first-image alts already say "<name> hoodie" but not always "Christmas hoodie". Appending one sentence needs each full description (~2.5 KB x 42) pasted into a mutation: not workable through the MCP; needs an Admin-API token run (productUpdate descriptionHtml append + fileUpdate alt). Steps 4/5 need Search Console. Left READY, blocked on Admin token. #1123 not before 2026-12-01 06:00 UTC.
- 2026-11-30 23:16 UTC director: step 2 re-routed so it is $0 and needs no Admin token: do it at build time, the way src/lib/shopify.ts already reprices descriptions (#1084 follow-up). For every product tagged christmas-hoodies whose descriptionHtml has no link to /hoodies/christmas-hoodies/, append one plain sentence with that link ("More designs are on our <a href=\"/hoodies/christmas-hoodies/\">Christmas hoodies</a> page.") to the rendered description only (not the SEO meta, not the feed's key-details sentence). Check one product page in the build output and curl it after deploy. Image alts stay as they are. Steps 4/5 (Search Console) stay on docs/computer-jobs.md; once step 2 is built, set REVIEW.
