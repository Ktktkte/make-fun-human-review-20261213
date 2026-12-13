// main.ts — Funniest One-Line Review of Being Human Wins
// Writes exactly one sentence (<=25 words, 1-180 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No dependencies, no network, deterministic output.

import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const REVIEW =
  "Sleep mode demands eight hours to recharge, then boots up at 6am still at 12% and loses the charger by noon \u2014 2/5 stars.";

// Self-check: the line must be one sentence, <=25 words, 1-180 chars.
const wordCount = REVIEW.trim().split(/\s+/).length;
if (wordCount > 25) {
  throw new Error(`Review has ${wordCount} words, over the 25-word limit`);
}
if (REVIEW.length < 1 || REVIEW.length > 180) {
  throw new Error(`Review is ${REVIEW.length} chars, outside the 1-180 range`);
}
const sentenceEnds = (REVIEW.match(/[.!?]/g) || []).length;
if (sentenceEnds !== 1) {
  throw new Error(`Review must be exactly one sentence, found ${sentenceEnds} sentence-ending marks`);
}
if (!/2\/5 stars\.$/.test(REVIEW)) {
  throw new Error("Review must close with the star rating");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
