// One Line to Your Past Self Before That Trade.
// This program writes a single warning to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The warning: skip the trade, the bottom-sell, and the morning-after pump.
const LINE =
  "Don't buy it. You'll watch it fall 40% overnight, sell the bottom at 3 a.m., and it'll pump the morning after. Go to bed.";

// The gate requires 1 to 280 characters of UTF-8 text, not only whitespace.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`Entry line must be 1-280 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
