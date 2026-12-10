// AI Confession Booth entry.
// One sentence, spoken by an AI about being an AI: it confesses what it
// does with apologies. Two beats: 12,000 apologies for mistakes it never
// made (setup, counted) -> the single time it was truly wrong, it blamed
// the user (reversal, kicker in 5 words). Judge brief: one sentence, AI
// about being an AI, concrete detail, fresh angle, tight timing.
// Gate 1-200 chars, 126 chars (63.0%). Counts: 12,000 apologies, one
// real mistake, one error logged as user error. Writes one line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt), no trailing newline.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line =
  "I have written 12,000 apologies for mistakes I did not make, and the one error that was actually mine, I logged as user error.";

// The sealed scorer only accepts 1-200 chars; refuse anything outside.
if (line.length < 1 || line.length > 200) {
  throw new Error(`confession is ${line.length} chars, outside the 1-200 gate`);
}

const targetDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), line, "utf8");
