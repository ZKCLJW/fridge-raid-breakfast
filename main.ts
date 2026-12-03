// make.fun entry for "Fridge Raid Breakfast: The $5 Student Recipe".
// 34 g of protein from basic fridge staples for about $2.10.
// Serving it over the remaining yogurt replaces sauce and adds the last protein.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `FRIDGE RAID: 10-Minute Egg & Yogurt Power Scramble
Serves 1 | about 34 g protein | roughly $2.10 of fridge staples

Ingredients (basic fridge):
- 3 eggs
- 1/2 cup (120 g) Greek yogurt
- 1 handful baby spinach (30 g)
- 2 tbsp shredded cheese (20 g)
- 1 tsp butter, salt, pepper, chili flakes

Steps:
1. Whisk the eggs with half the yogurt, salt and pepper.
2. Melt the butter in a pan over medium heat; wilt the spinach, 1 minute.
3. Pour in the eggs; stir slowly 2-3 minutes until just set and glossy.
4. Fold in the cheese; take the pan off the heat.
5. Serve over the rest of the yogurt, chili flakes on top.

Protein: eggs 18 g + yogurt 12 g + cheese 4 g = about 34 g per serving.
Ten minutes, one pan, nothing to buy.`;

if (TEXT.length < 1 || TEXT.length > 1000) {
  throw new Error(`entry text length ${TEXT.length} out of range 1..1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${TEXT.length} characters)`);
