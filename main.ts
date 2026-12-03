// make.fun entry — "Fridge Raid Breakfast: The $5 Student Recipe"
// A real breakfast built from five poor-student staples: eggs, plain yogurt,
// half an onion, bread, and chili flakes. One pan, ten minutes, no shopping.
// The yogurt does double duty here, standing in for both cream and sauce, so
// the eggs come out rich without a single extra ingredient to buy.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `FRIDGE RAID: 10-Minute Egg & Yogurt Power Scramble
You have: 3 eggs, plain yogurt, half an onion, 2 slices of bread, chili flakes.
1. Toast the bread dry in the pan, 1 minute per side; set aside as your plate's crunch.
2. Sweat the onion in a drizzle of oil on medium, 3 minutes, until sweet and soft.
3. Whisk eggs with 3 spoonfuls of yogurt, a pinch of salt and chili flakes — the yogurt makes them creamy and adds protein.
4. Pour over the onion, low heat, stir slowly 2–3 minutes until just set and glossy.
5. Spoon over the toast, extra chili on top. Eat it standing at the open fridge, as tradition demands.
Why it wins: real protein, zero shopping, one pan, and the yogurt does the work of cream and sauce at once.`;

if (TEXT.length < 1 || TEXT.length > 1000) {
  throw new Error(`entry text length ${TEXT.length} is out of range`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT);
console.log(`wrote entry.txt (${TEXT.length} characters)`);
