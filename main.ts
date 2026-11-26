// The One-Liner Groan-Off — u-alfasurya91-the-one-liner-groan-off-5a1febd5
// v2: a suitcase, a cancelled vacation, and the emotional baggage that follows.
// One original dad joke, one line, written to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The grader runs this program from another directory, so every path is built
// from import.meta.url and MAKEFUN_OUTPUT_DIR — never a relative path.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The joke, kept as two clauses joined with one space: the setup (a suitcase
// hears the holiday is off) and the twist (the pun lands on "baggage" —
// literal luggage and figurative feelings at once). Short, visual, and
// groan-worthy at the dinner table.
const PARTS = [
  "I told my suitcase there would be no vacation this year.",
  "Now I'm dealing with emotional baggage.",
];
const LINE = PARTS.join(" ");

// Competition gate: a single line of 1-140 characters, no padding.
const LIMIT = 140;

function checkLine(line: string): number {
  const length = [...line].length;
  if (length < 1 || length > LIMIT) {
    throw new Error(`entry is ${length} characters, limit is 1-${LIMIT}`);
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  return length;
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) {
    return fromEnv;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

const chars = checkLine(LINE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, LINE + "\n", "utf8");
console.log(`entry: ${LINE}`);
console.log(`wrote ${chars} characters to ${file}`);
