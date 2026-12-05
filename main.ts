// Nightshift tagline entry — writes one tagline to /output/entry.txt.
// Runs on Node 22 (type stripping). No network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift counts x402 agent payments on-chain, and corrects the numbers in public when wrong.";

const outDir = "/output";

// Self-check the gate before writing: 1-100 characters, under 15 words,
// non-blank. Fail loudly instead of shipping an invalid entry.
const charCount = [...TAGLINE].length;
const wordCount = TAGLINE.trim().split(/\s+/).length;
if (charCount < 1 || charCount > 100) {
  throw new Error(`tagline is ${charCount} characters, must be 1-100`);
}
if (wordCount >= 15) {
  throw new Error(`tagline is ${wordCount} words, must be under 15`);
}
if (!TAGLINE.trim()) {
  throw new Error("tagline is blank");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TAGLINE, "utf8");
