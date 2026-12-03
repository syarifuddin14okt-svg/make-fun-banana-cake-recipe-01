// banana-cake-recipe-01 — make.fun entry for
// "One Pound, One Perfect Banana Cake"
// (u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5).
//
// Writes one complete classic banana cake recipe to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). No network,
// no model call, no randomness: the same text on every run.
//
// The recipe: one pound (454 g) each of flour, butter, sugar, eggs
// and very ripe bananas, with mixing and baking steps, two
// variations and three fail-proof tips — all inside 1000 characters.
//
// Revision (v2): sharper than the first draft — a sensory payoff line
// so the cake is easy to picture and want, tip 2 rewritten to cover
// the even rise explicitly (oven door shut, stop folding early),
// and proper degree symbols restored.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "One-Pound Banana Cake\n" +
  "454g (1 lb) each: plain flour, butter, sugar, eggs (about 4), very ripe bananas (about 3, black-spotted).\n" +
  "Heat oven to 180\u00b0C (350\u00b0F). Grease and line a 23cm round tin. Mash bananas with 1 tsp vanilla.\n" +
  "Cream butter and sugar 3 minutes until pale and fluffy. Beat in eggs one at a time, then the bananas.\n" +
  "Fold in flour with 2 tsp baking powder and 1/2 tsp salt until just combined.\n" +
  "Bake 50-55 minutes until golden, a skewer comes out clean and the top springs back. Cool 10 minutes in the tin, then on a rack. Slice into a moist, tender crumb that smells of caramel and banana.\n" +
  "Variations: fold in 100g dark chocolate chips; or swap half the butter for sour cream for a tangy crumb.\n" +
  "Tips: 1) Use bananas black and soft - under-ripe fruit gives no flavour. 2) Don't open the oven before 45 minutes, and stop folding the moment the flour disappears - both keep the rise even and the crumb tender. 3) Check at 50 minutes - five minutes too long dries the cake out.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = RECIPE.trim();
  if (text.length < 1 || text.length > 1000) {
    throw new Error(
      `entry text is ${text.length} characters, outside the 1-1000 gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry text is blank");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  chmodSync(target, 0o644);
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
