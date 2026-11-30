// One-Line Language Roast — make.fun entry.
// Writes one line, max 160 chars, roasting one programming language,
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "PHP was written by someone who thought `$` belonged in front of every variable and consistency belonged nowhere.";

// The gate accepts 1-160 UTF-8 characters; fail loudly instead of
// submitting an entry the scorer would mark invalid.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-160 gate`);
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
