---
status: LIVE
lane: W
type: article
cluster: tees
keyword: secret santa gifts for men
volume: 27100
kd: 9
slug: secret-santa-gifts-for-men
---
## Secret Santa Gifts for Men: Funny Tees for the Guy You Drew
- `draft: true`, `cluster: 'tees'` in src/data/guides.ts, appended at the end of allGuides. 5 pick groups (Quack of Dawn tee; Today's Special: Tag Soup tee; My Partner Says It Was Out. pickleball tee; Peaked in 1898 tee; Bad Weather Is My Overtime tee), 5 sections, 6 FAQs, roughly 1,100 words.
- Keyword: "secret santa gifts for men" 27,100 / KD 9 (RankHero, measured 2026-10-18 per docs/pipeline/616). NOT re-pulled this run (RankHero returned 403 unattended); under 90 days old. Editorial gift phrase, guide target only (R2.10). Unowned: #616 claims 'secret santa gift', #617 'funny secret santa gifts'. Director: confirm the keyword.
- Picks (all ACTIVE, every handle in src/data/fresh-designs.json, checked by the writer): mens-hunting-marsh-morning-graphic-tee, mens-hunting-todays-special-tag-soup-graphic-tee, unisex-pickleball-my-partner-says-it-was-out-graphic-tee, mens-gym-old-school-strength-graphic-tee, mens-lineman-bad-weather-is-my-overtime-graphic-tee. Art, colors, sizes, fabrics and prices from live Shopify Stories read 2026-11-28/29. Overlap with other guides: tag soup (christmas-gifts-for-hunters), peaked in 1898 (gifts-for-gym-rats), lineman (guy-gifts), all non-lead or single-use; no guide shares 2+ picks that lead it.
- Price limit sentence and order-by lines use the [[..||..]] and Dec 4 forms so price.ts reprices them (tees $29.99 from Dec 1).
- Links: /christmas-shirts-for-men/, /graphic-tees-for-men/, /mens-gym-shirts/, /hunting-t-shirts/, /shipping-returns/, guides guy-gifts, xmas-gifts-for-him, funny-gifts-for-dad, cheap-christmas-gifts, christmas-gifts-for-coworkers, white-elephant-gifts. FAQ questions are not from PAA/GSC.
- `npx astro build`: passes (drafts are not built).
## Log
- 2026-11-29 UTC writer: drafted.
- 2026-11-29 23:24 UTC director: LIVE (draft: false; Nov 29 Chicago article 1 of 2). Keyword confirmed: secret santa gifts for men 27,100 / KD 9, guide target only (R2.10), not owned elsewhere. Fixed before LIVE (R8.6): title said 'Funny Tees Around $25', false from Dec 1 (tees $29.99): now 'Under $30'; the 'If your exchange is earlier than that, order now' sentence dangled after the Dec 5 cutoff rewrite: wrapped in {{ ||}}. Dec 2 / Dec 6 rewrites read: prices and cutoff right. Built with PRICE_DATE=2026-12-06: 0 ⟦/{{/[[, every guide and product link resolves.
