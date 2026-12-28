---
status: PARKED
lane: W
type: article
cluster: hoodies
keyword: none (no measured, unowned keyword with 3+ A-grade picks)
slug: none
---
Writer run 2026-12-05 wrote no article; nothing was added to src/data/guides.ts.
## Why
- RankHero via scripts/keyword-gap.py returned null for every phrase tried (funny hunting shirts, fishing hoodie, hunting hoodie, funny gym hoodies, hoodies for guys, funny camo hoodie, gifts for hunters, funny hiking shirts). R2.1: no measurement, no build. Per the 2026-12-02 REDO on #1130, a claimed phrase is not reused.
- Measured phrases in src/data/keyword-bank.json that are not claimed by a collection or guide: gym tops women 33,100/KD8 and gym clothes women 14,800/KD10 (both look like R2.10 blended numbers, no competition count, and only 4 women's gym/pilates A-grade picks exist, all already in pilates-gifts or gym-hoodies-for-women); mens hunting hoodie 880/KD26 (only 2 hunting hoodies in src/data/fresh-designs.json: Tag Soup and Not Lost. Scouting.; the camo hoodies used in christmas-gifts-for-hunters are not in the A-grade list; Not Lost. Scouting. already appears in 2 guides); gym hoodie men 1,000/KD24 (collides with the gym-hoodies and gym-hoodies-for-men collections, R2.8).
- Zip-up hoodie women is owned by its collection (R9.11).
## Needed to unblock
- RankHero answering (or a Search Console/DataForSEO pull) so a fresh keyword-gap.py sweep can run, and 3+ new A-grade products in the hunting or women's gym niche.
## Log
- 2026-12-05 UTC writer: parked, no article written.
- 2026-12-06 UTC writer: keyword-gap.py still returns null (RankHero down); parked again, no article written.
- 2026-12-06 20:45 UTC writer: second run today, keyword-gap.py still null (RankHero down); parked, no article written.
- 2026-12-07 15:45 UTC writer: RankHero returns HTTP 403 (curl, Mozilla UA), keyword-gap.py still null; parked, no article written.
- 2026-12-07 20:39 UTC writer: RankHero still HTTP 403; parked again, no article written.
- 2026-12-08 15:45 UTC writer: keyword-gap.py still null (RankHero unreachable/blocked); no new products; parked again, no article written.
- 2026-12-08 20:45 UTC writer: RankHero still HTTP 403, keyword-gap.py null; parked again, no article written.
- 2026-12-09 15:45 UTC writer: RankHero still HTTP 403, keyword-gap.py null. Re-scanned keyword-bank.json measured phrases: every one with 3+ fitting A-grade picks is claimed by a collection/guide (R2.8); football/womens football phrases (2,900/KD16) have 0 A-grade picks. Parked again, no article written.
- 2026-12-09 20:43 UTC writer: keyword-gap.py still returns [] (RankHero blocked); same state as 15:45 run, no new products; parked again, no article written.
- 2026-12-10 UTC writer: keyword-gap.py still returns null for every phrase (RankHero blocked); no new A-grade products; parked again, no article written.
- 2026-12-10 UTC writer (2nd run): keyword-gap.py still null for 'funny hoodies for teens'; parked, no article.
- 2026-12-11 UTC writer: RankHero still HTTP 403, keyword-gap.py null for 'funny hoodies for teens'; no new A-grade products; parked again, no article written.
- 2026-12-11 20:40 UTC writer: RankHero still HTTP 403, keyword-gap.py null for 'funny hoodies for teens'; no new A-grade products; parked again, no article written.
- 2026-12-12 UTC writer: RankHero still HTTP 403, keyword-gap.py null for 'funny hoodies for teens'; no new A-grade products; parked again, no article written.
- 2026-12-12 20:40 UTC writer: RankHero still HTTP 403 (checked again); no measurement possible; parked, no article written.
- 2026-12-13 15:45 UTC writer: keyword-gap.py still null for 'funny hoodies for teens' (RankHero blocked); no new A-grade products; parked again, no article written.
- 2026-12-13 20:40 UTC writer: keyword-gap.py still null for 'funny hoodies for teens' (RankHero blocked); no new A-grade products; parked again, no article written.
- 2026-12-28 20:40 UTC writer: keyword-gap.py still returns [] (RankHero no data); no measured unowned keyword with 3+ A-grade picks; parked, no article written.
