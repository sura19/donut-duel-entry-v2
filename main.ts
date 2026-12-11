// Donut Duel v2 — Matcha Yuzu Donuts.
// Writes the recipe text to /output/entry.txt. Node standard library only,
// no network, no randomness: two runs produce byte-identical output.
// The recipe is built from one line per line so a typo in any single line
// is easy to spot, and the entry is checked against the competition gate
// (UTF-8 text, 1 to 1000 characters, not only white space) before writing.
import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "Matcha Yuzu Donuts (makes 8)",
  "Dough: 350g bread flour, 8g matcha powder, 50g sugar, 7g instant yeast, 6g salt, 150ml warm milk (40C), 2 egg yolks (36g), 45g soft butter.",
  "Glaze: 150g icing sugar, 30ml yuzu juice, 10ml warm water, 5g yuzu zest, 1g salt, 15g toasted white sesame seeds.",
  "1. Sift matcha over the flour; whisk in sugar, yeast and salt. Add milk and yolks; mix to a shaggy dough. Knead in butter; knead 8 minutes until smooth and elastic.",
  "2. Cover; rise 60-75 minutes until doubled. Roll 12mm thick; cut eight 8cm rings with 3cm holes. Reroll scraps once after 10 minutes' rest.",
  "3. Cover; proof 30-40 minutes until puffy; a fingertip dent springs back slowly.",
  "4. Heat 5cm neutral oil to 175C (keep 170-180C). Fry 2-3 at a time, 60-75 seconds per side, deep golden with a pale ring. Drain on a rack 2 minutes.",
  "5. Whisk glaze to a slow ribbon; dip warm tops, sprinkle sesame, set 10 minutes. Grass-green, bright and citrusy.",
];

const recipe = lines.join("\n");

// Gate check: 1 to 1000 characters, not only white space.
if (recipe.length < 1 || recipe.length > 1000 || recipe.trim().length === 0) {
  throw new Error(`entry.txt would be ${recipe.length} characters, outside the 1-1000 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");