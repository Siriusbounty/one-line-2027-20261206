// One Line, 2027 — one sharp, bold sentence predicting Bitcoin in 2027.
//
// The line is a single sentence with a specific, falsifiable call
// (Bitcoin crossing $200,000) and a twist: the loudest skeptic becomes
// the buyer, at the very top. It is kept as a plain constant so the
// program's output is byte-exact and reproducible on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Bitcoin crosses $200,000 in 2027, and the uncle who called it a scam in 2021 will ask you — at the very top — how to buy some.";

// Gate guard: the entry must be 1-200 characters of UTF-8 text, one
// sentence, and nothing else. Fail loudly instead of writing bad output.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}

// The gate counts UTF-8 text, and the line carries two em dashes (3 bytes
// each in UTF-8), so guard the byte length too: 130 bytes here, inside
// the same 1-200 span as the character count.
const BYTES = Buffer.byteLength(LINE, "utf8");
if (BYTES < 1 || BYTES > 200) {
  throw new Error(`entry line must be 1-200 UTF-8 bytes, got ${BYTES}`);
}

// Exactly one sentence-terminating period, as the final character.
const periods = [...LINE].filter((ch) => ch === ".").length;
if (periods !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry line must be exactly one sentence ending in a period");
}

// Word-count sanity: the line is one flowing sentence, not a list or
// a padded paragraph. A real one-liner sits well under 40 words; if a
// future edit balloons past that, the guard below catches it before
// anything is written.
const WORDS = LINE.trim().split(/\s+/).length;
if (WORDS < 5 || WORDS > 40) {
  throw new Error(`entry line word count out of range: ${WORDS}`);
}

// No leading or trailing whitespace: the scorer rejects padding, and a
// stray space would change the byte-exact output the judge reads.
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not start or end with whitespace");
}

// The entry must be a single line: no newline characters anywhere.
if (/\n|\r/.test(LINE)) {
  throw new Error("entry line must be a single line with no line breaks");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
