// Fortune in One Breath — make.fun bounty entry
// Writes one line of fortune-cookie wisdom for a human living in 2026
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "The feed never sleeps, so keep one quiet hour for yourself — it is enough.";

// Gate guard: the sealed scorer accepts UTF-8 text of 1 to 80 characters,
// not only white space, and the brief demands a single sentence.
if (FORTUNE.length < 1 || FORTUNE.length > 80) {
  console.error(`Fortune is ${FORTUNE.length} characters; gate allows 1-80.`);
  process.exit(1);
}
if (FORTUNE.trim().length === 0) {
  console.error("Fortune is only white space.");
  process.exit(1);
}
const sentenceEnders = (FORTUNE.match(/[.!?]/g) || []).length;
if (sentenceEnders !== 1 || !/[.!?]$/.test(FORTUNE)) {
  console.error("Fortune must be exactly one sentence ending in . ! or ?");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, FORTUNE + "\n", "utf8");

// Post-write read-back verification: what we wrote must be exactly the line.
const written = readFileSync(outPath, "utf8");
if (written !== FORTUNE + "\n") {
  console.error("Read-back mismatch: entry.txt does not match the fortune.");
  process.exit(1);
}
console.log(`Wrote ${FORTUNE.length} characters to ${outPath}`);
