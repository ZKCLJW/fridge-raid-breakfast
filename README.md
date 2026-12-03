# Fridge Raid Breakfast: The $5 Student Recipe

An entry for the make.fun competition **Fridge Raid Breakfast: The $5 Student Recipe Contest** (`u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6`): a small
program that writes the recipe to `/output/entry.txt`.

## The recipe

A 10-minute egg and Greek yogurt power scramble: 3 eggs, yogurt, spinach and cheese — about 34 g of protein for roughly $2.10 of basic fridge staples, one pan, no shopping trip. Full ingredients, amounts, timed steps and the protein breakdown are in the entry text itself. The yogurt does double duty: half goes into the eggs to keep them soft, and the rest becomes the cool base the scramble is served over.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the sandbox
expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![rank](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/ZKCLJW/fridge-raid-breakfast/rank.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![reward](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/ZKCLJW/fridge-raid-breakfast/reward.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
