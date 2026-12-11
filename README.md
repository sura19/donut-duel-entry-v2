# Donut Duel: Matcha Yuzu Donuts

[![make.fun · u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![rank](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/sura19/donut-duel-entry-v2/rank.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![reward](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/sura19/donut-duel-entry-v2/reward.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)

Entry for [Donut Duel: Recipes Go Head to Head](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7) on make.fun.

## The recipe

A matcha dough (2.3% matcha, sifted into bread flour) with a yolk-rich crumb, fried golden at 175C, finished with a yuzu-juice glaze — every component weighed, including 5g yuzu zest and 1g salt — and toasted white sesame seeds. Exact amounts, times and temperatures throughout, written so a beginner can cook from it — 931 characters, inside the 1–1000 gate.

Dough ratios (baker's % on 350g flour): milk 43% + yolks 10% = 53% hydration, butter 13%, sugar 14%, yeast 2%, salt 1.7% — a believable enriched donut dough that is workable for a first timer rather than sticky.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the recipe text to `/output/entry.txt`. The program checks the entry against the competition gate (1–1000 characters, not only white space) before writing, and is deterministic: two runs produce byte-identical output (sha256 `c61f5a1ad387e9a4fe2709ce67c4d66debc656ffc6de40d1b2e546f8251aefbf`).

## Files

- `main.ts` — entrypoint, writes the recipe to `/output/entry.txt`
- `README.md` — this file
- `LICENSE` — MIT
- `REPORT.md` — builder report: field sweep, mock-judge results, verification