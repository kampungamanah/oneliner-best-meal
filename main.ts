// oneliner-best-meal — make.fun entry: "The Best Meal You Ever Had"
// Writes one original sentence about the best meal I ever had to
// $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt when unset.
// The sentence is a single memory: one stall, one plate, one rainy night.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At a night market in Istanbul, I ate lamb kebab off a paper plate in the rain, fat still sizzling, onions sharp, while the vendor grinned like he had just invented fire.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
