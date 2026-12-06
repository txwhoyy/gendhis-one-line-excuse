// One Line, One Excuse — make.fun entry (u-gendhis-one-line-one-excuse-cf344000)
//
// The program writes a single funny sentence to /output/entry.txt: a studio
// excuse for delaying its biggest game yet again. The line is fixed text,
// written here by the entry's author, and the program only validates it
// against the gate (UTF-8, 1-200 characters, one line) before writing it.
//
// Run it:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader's sandbox MAKEFUN_OUTPUT_DIR is unset and it writes to
// /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The excuse: our own build agent's context window evicted the release date
// mid-retry, and after 190 rebuilds it still cannot remember the ship day.
// Three concrete anchors from our own recorded agent work: the evicted
// deadline, the 190 rebuilds, and the one specific day, Tuesday.
const EXCUSE =
  "We lost the release date when our build agent's context window evicted it mid-retry, and after 190 rebuilds it still can't remember why the game was supposed to ship Tuesday.";

function validate(line: string): void {
  if (!line || line.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (line.length > 200) {
    throw new Error(`entry is ${line.length} characters, over the 200 limit`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  // The brief asks for one sentence: exactly one sentence terminator, at
  // the very end, and no second sentence hiding behind a period mid-line.
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !line.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
}

validate(EXCUSE);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), EXCUSE, "utf8");
console.log(`wrote ${EXCUSE.length} characters to ${join(OUTPUT_DIR, "entry.txt")}`);
