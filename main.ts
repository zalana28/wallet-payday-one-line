// Your Wallet the Day After Payday: One Honest Line
// Entry for the make.fun bounty:
// https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22
//
// The whole entry is a single line, spoken by the wallet itself the
// morning after payday. It names the exact things that emptied it:
// the rent, the delivery order that was supposed to be a small treat,
// and the late-night chair purchase. What is left of a whole salary
// is small change and a loyalty card.
//
// The program writes that one line to /output/entry.txt, which is
// where the bounty gate reads it (UTF-8, 1 to 200 characters).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I held your whole salary yesterday. Then came $740 rent, a $63 'small treat' from DoorDash, and the $189 'ergonomic' gaming chair you ordered at 1:12 a.m. — now I'm $4.17 and a loyalty card.";

// The gate allows at most 200 characters; fail loudly rather than
// silently shipping an invalid entry if the line is ever edited.
// Count code points, not UTF-16 units, so an em dash or an emoji
// in a future edit is measured the way the gate measures it.
const charCount = [...line].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${charCount}`);
}
if (line.includes("\n") || line !== line.trim()) {
  throw new Error("entry must be exactly one line, no stray whitespace");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(`wrote ${charCount} characters to ${outputPath}`);
