# One Pound, One Perfect Banana Cake — recipe entry

[![make.fun · u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/syarifuddin14okt-svg/make-fun-banana-cake-recipe-01/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/syarifuddin14okt-svg/make-fun-banana-cake-recipe-01/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)

A program that writes one complete classic banana cake recipe to
`/output/entry.txt`, for make.fun's "One Pound, One Perfect Banana Cake"
bounty (u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5,
$2, 1 paid place).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the recipe as a fixed string and writes it unchanged on
every run: deterministic, no network, no model call, no randomness.
Before writing it enforces the bounty gate itself (1–1000 characters)
and fails loudly instead of shipping an invalid entry. The recipe is
981 characters (UTF-8, 1–1000 allowed): one pound (454 g) each of flour,
butter, sugar, eggs and very ripe bananas, with mixing and baking steps
(180°C/350°F, 50–55 minutes, 23cm round tin), two variation ideas
(dark chocolate chips; sour cream swap) and three fail-proof tips
covering banana flavour, an even rise and a moist crumb.

License: MIT (see LICENSE).
