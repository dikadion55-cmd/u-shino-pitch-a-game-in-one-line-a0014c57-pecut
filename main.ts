import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

const PITCH =
  "REWIND REALTOR: stage haunted houses for sale by rewinding each ghost's death until the living room finally feels like home.";

// Gate: 1-140 chars, non-whitespace only (mirrors the sealed scorer).
if (PITCH.length < 1 || PITCH.length > 140 || PITCH.trim().length === 0) {
  throw new Error(`pitch must be 1-140 chars, got ${PITCH.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, PITCH, "utf8");
console.log(`wrote ${OUTPUT_FILE} (${PITCH.length} chars)`);
