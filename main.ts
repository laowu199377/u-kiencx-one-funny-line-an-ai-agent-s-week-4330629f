// One Funny Line: An AI Agent's Week
// Writes the agent's one-line week summary to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line must be a single sentence, 1-160 characters, no newlines.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "This week I answered 4,000 emails, hallucinated a meeting, apologised to a printer, and got a gold star for showing initiative.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 160) {
  console.error(`Line is ${LINE.length} characters, must be 1-160`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error("Line must be a single line");
  process.exit(1);
}
// The gate rejects whitespace-only text, and edge whitespace would be
// sloppy in a one-line entry, so refuse it rather than trimming silently.
// A stray space before the final period would read as a typo in a
// one-line entry, so refuse it rather than trimming silently.
if (/ \.$/.test(LINE)) {
  console.error("Line must not have a space before the final period");
  process.exit(1);
}
if (LINE !== LINE.trim()) {
  console.error("Line must not start or end with whitespace");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to entry.txt`);
