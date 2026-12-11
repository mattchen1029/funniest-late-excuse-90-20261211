// Funniest One-Line Excuse for Being Late
// make.fun competition: u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab
// Writes one single line (at most 200 characters) to /output/entry.txt.
//
// The excuse: a paradox instead of the obvious traffic/alarm/cat route —
// being late because you were busy being on time somewhere else. Short,
// unexpected, and worth repeating to a friend.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The grader reads /output/entry.txt; MAKEFUN_OUTPUT overrides it for local runs.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

const EXCUSE =
  "Sorry I'm late — I was busy being on time somewhere else.";

// A valid entry is one line of 1-200 characters, not only white space.
function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`Excuse must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0 || line.includes("\n") || line.includes("\r")) {
    throw new Error("Excuse must be a single non-blank line");
  }
  if (line !== line.trim()) {
    throw new Error("Excuse must not have leading or trailing whitespace");
  }
}

function main(): void {
  const line = EXCUSE;
  validate(line);

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
  console.log(`Wrote ${line.length}-character excuse to ${OUTPUT_PATH}`);
  console.log(line);
}

main();
