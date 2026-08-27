# Owner's Desk (home-build/)

This repository also contains a Medicare Part D PHP app at the root. When the user is talking about the house, land, Hammonton, permits, trades, budget, or acting as GC, work in `home-build/`.

## Source of truth

- `home-build/data/*.json` — project books (`site.json` is the lot / survey digest)
- `home-build/survey/` — SNS job 26-244 sheet 1 (sheet 2 not on file)
- `home-build/code/hammonton-code-through-021-2024.txt` — general town code through Ord. 021-2024
- Chapter 175 Land Development (zoning/Pinelands) is NOT in that file; use `data/jurisdiction.json` until the user adds that volume

## When the user reports a fact

Update the matching JSON. Do not invent bids, fees, or inspection results. Town fee figures in the 2024 code may be stale — say so.
