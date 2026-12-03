# One Pan, One Perfect Omelette

[![Competition](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![Rank](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/albertbuilds123-hub/makefun-perfect-omelette/rank.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![Reward](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/albertbuilds123-hub/makefun-perfect-omelette/reward.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)

An entry for the [One Pan, One Perfect Omelette](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 1 paid place.

`main.ts` (Node 22, standard library only) writes one complete omelette
recipe to `/output/entry.txt` (964 characters): exact amounts, timed
steps with heat, two variations, and three tips.

> One-Pan Perfect Omelette (serves 1)
> 3 eggs, 1 tbsp butter, 2 tbsp milk, 30g grated Gruyere, 1 tbsp chopped chives, salt and pepper.
> 1. Whisk eggs, milk, salt and pepper for 30 seconds until just combined, never frothy.
> 2. Melt butter in a 20cm non-stick pan over medium heat until it foams, about 1 minute.
> 3. Pour in the eggs. Stir gently with a spatula for 20 seconds, then leave on medium heat until the edges set but the centre still trembles, about 30 seconds.
> 4. Scatter cheese and chives over one half. Tilt the pan and fold the empty half over. Slide onto a plate.
> Variations: (1) Mushroom and thyme: saute 50g sliced mushrooms first, 3 minutes on medium heat. (2) Smoked salmon and cream cheese: add 30g salmon with the cheese and finish with dill.
> Tips: (1) Pull the pan off the heat 10 seconds early, the eggs finish cooking on the plate. (2) Use room-temperature eggs, they whisk smoother. (3) Never brown the butter: foam, not sizzle, keeps it golden.

Before writing, the program checks the recipe against the gate (UTF-8
text, 1 to 1000 characters, not only whitespace, and it contains the
required parts: amounts, timed steps, two variations, three tips).

## Usage

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```
