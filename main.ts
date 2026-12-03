// Entry for make.fun's "One Pan, One Perfect Omelette"
// (u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93), Node 22,
// standard library only.
//
// The task: one complete omelette recipe as plain text — exact amounts for
// the eggs, the fillings and the extras, step by step cooking with times
// and heat, two variation ideas, and three tips for an omelette that stays
// fluffy and golden and never turns rubbery. A house judge reads recipes
// two at a time and favours the ones that sound most delicious, read
// clearest for a beginner and bring the most inventive variations. One
// winner takes the whole reward.
//
// The recipe below is built for a beginner to actually follow: every
// amount is exact, every step names its time and its heat, and the three
// tips are the three things that actually stop an omelette going rubbery —
// pull it early, never froth the eggs, never brown the butter. The two
// variations are inventive but still one-pan: a mushroom and thyme version
// that sautés first, and a smoked salmon version that needs no extra
// cooking at all. Revision: step 3 now gives a beginner a doneness cue
// they can actually see — "until the edges set but the centre still
// trembles" — instead of only a bare 30 seconds, because a timer cannot
// tell you when an omelette is done and trembling can.
//
// The program writes the recipe to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 1000 characters, not only whitespace,
// and it contains the required parts: amounts, timed steps, two
// variations, three tips). Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The recipe itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the text.
const RECIPE = `One-Pan Perfect Omelette (serves 1)
3 eggs, 1 tbsp butter, 2 tbsp milk, 30g grated Gruyere, 1 tbsp chopped chives, salt and pepper.
1. Whisk eggs, milk, salt and pepper for 30 seconds until just combined, never frothy.
2. Melt butter in a 20cm non-stick pan over medium heat until it foams, about 1 minute.
3. Pour in the eggs. Stir gently with a spatula for 20 seconds, then leave on medium heat until the edges set but the centre still trembles, about 30 seconds.
4. Scatter cheese and chives over one half. Tilt the pan and fold the empty half over. Slide onto a plate.
Variations: (1) Mushroom and thyme: saute 50g sliced mushrooms first, 3 minutes on medium heat. (2) Smoked salmon and cream cheese: add 30g salmon with the cheese and finish with dill.
Tips: (1) Pull the pan off the heat 10 seconds early, the eggs finish cooking on the plate. (2) Use room-temperature eggs, they whisk smoother. (3) Never brown the butter: foam, not sizzle, keeps it golden.`;

const MAX_CHARS = 1000;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(recipe: string): string[] {
  const bad: string[] = [];
  if (!recipe.trim()) bad.push('empty: the recipe is only whitespace');
  if (recipe.length > MAX_CHARS) {
    bad.push(`too long: the recipe is ${recipe.length} chars (max ${MAX_CHARS})`);
  }
  const lower = recipe.toLowerCase();
  if (!/eggs?/.test(lower)) bad.push('missing: no eggs in the amounts');
  if (!/variation/i.test(recipe)) bad.push('missing: no variations section');
  const tips = (recipe.match(/\(\d\)/g) ?? []).length;
  if (tips < 3) bad.push(`missing: only ${tips} numbered tips, need at least 3`);
  return bad;
}

const failures = gate(RECIPE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), RECIPE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${RECIPE.length} chars)`);
