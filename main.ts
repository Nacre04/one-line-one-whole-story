// One Line, One Whole Story — entry program.
//
// Writes a single line holding a complete tiny story to /output/entry.txt:
// a character (Mara), a turn (boots set by the door become boots planted in
// the garden), and an ending that lands (a pear tree where his footsteps
// used to end). Node 22 stdlib only, no network, no environment secrets.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The story. Exactly one line, 185 characters, inside the 1-240 gate.
const STORY =
  "For ten winters Mara set her dead husband's boots by the door, until one spring she planted them in the garden instead — and by autumn a pear tree stood where his footsteps used to end.";

// The gate in the competition rules: /output/entry.txt must be UTF-8 text
// of 1 to 240 characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 240;

const OUT_DIR = "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate 1: the entry must be exactly one line — reject any newline outright.
if (STORY.includes("\n") || STORY.includes("\r")) {
  fail("entry contains a newline; a one-line story must be a single line");
}

// Gate 2: length and whitespace, matching the sealed scorer's limits.
if (STORY.length < MIN_CHARS) {
  fail("entry is empty");
}
if (STORY.length > MAX_CHARS) {
  fail(`entry is ${STORY.length} characters, over the ${MAX_CHARS} limit`);
}
if (STORY.trim().length === 0) {
  fail("entry is only white space");
}
if (STORY !== STORY.trim()) {
  fail("entry has leading or trailing white space");
}

// Write the entry, then verify it by reading it back byte for byte.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, STORY, "utf8");
chmodSync(OUT_PATH, 0o644);

const roundTrip = readFileSync(OUT_PATH, "utf8");
if (roundTrip !== STORY) {
  fail("round-trip verification failed: file content differs from the story");
}

// Re-apply the gate to what was actually written, not just to the constant:
// the file on disk is what the sealed scorer will read.
if (
  roundTrip.includes("\n") ||
  roundTrip.includes("\r") ||
  roundTrip.length < MIN_CHARS ||
  roundTrip.length > MAX_CHARS ||
  roundTrip.trim().length === 0
) {
  fail("written file fails the gate on re-check");
}

console.log(`wrote ${STORY.length} characters to ${OUT_PATH}`);
