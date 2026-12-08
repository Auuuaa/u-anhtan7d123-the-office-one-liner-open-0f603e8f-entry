// The Office One-Liner Open — entry program.
// Writes one original office joke to /output/entry.txt and validates
// the competition gate (UTF-8 text, 1 to 280 characters, not blank)
// before writing anything.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I reported my broken chair to IT. They sent a ticket number, a satisfaction survey, and a new chair — in that order, and the chair went to Dave.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function validateGate(text: string): void {
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `Gate failed: entry is ${length} characters, must be ${MIN_CHARS}-${MAX_CHARS}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Gate failed: entry is only whitespace.");
  }
  if (text.includes("\n")) {
    throw new Error("Gate failed: entry must be a single line.");
  }
}

function main(): void {
  validateGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`Wrote ${[...ENTRY].length}-character entry to ${outPath}`);
}

main();
