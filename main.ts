// One Line, One Whole Story — entry program (fresh rewrite).
//
// Writes one line holding a complete tiny story to entry.txt:
// Mara, ten winters of boots by the door; one spring she plants them
// instead; by autumn a pear tree stands where his footsteps used to end.
// A character, a turn, and an ending that lands — in a single line.
//
// Node 22, standard library only. No network, no input, no secrets.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "For ten winters Mara set her dead husband's boots by the door, until one spring she planted them in the garden instead — and by autumn a pear tree stood where his footsteps used to end.";

// Competition gate (sealed scorer): /output/entry.txt must be UTF-8 text
// of 1 to 240 characters, not only white space.
const GATE_MIN = 1;
const GATE_MAX = 240;

const OUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR !== undefined &&
  process.env.MAKEFUN_OUTPUT_DIR !== ""
    ? process.env.MAKEFUN_OUTPUT_DIR
    : "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// Returns a reason the text fails the gate, or null when it passes.
function gateError(text: string): string | null {
  if (text.length < GATE_MIN) return "entry is empty";
  if (text.length > GATE_MAX) {
    return `entry is ${text.length} characters, over the ${GATE_MAX} limit`;
  }
  if (/[\n\r]/.test(text)) return "entry spans more than one line";
  if (text.trim().length === 0) return "entry is only white space";
  if (text !== text.trim()) return "entry has leading or trailing white space";
  return null;
}

function main(): void {
  const bad = gateError(STORY);
  if (bad !== null) {
    console.error(`error: ${bad}`);
    process.exit(1);
  }

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, STORY, "utf8");
  chmodSync(OUT_FILE, 0o644);

  // Round-trip verify at the byte level: the file on disk is what the
  // sealed scorer reads, so compare raw bytes, not just decoded text.
  const onDisk = readFileSync(OUT_FILE);
  const expected = Buffer.from(STORY, "utf8");
  if (!onDisk.equals(expected)) {
    console.error("error: round-trip verification failed (bytes differ)");
    process.exit(1);
  }
  // The file must end with the story's last character, never a newline.
  if (onDisk[onDisk.length - 1] === 0x0a || onDisk[onDisk.length - 1] === 0x0d) {
    console.error("error: written file ends with a newline");
    process.exit(1);
  }
  const decoded = onDisk.toString("utf8");
  const badAfterWrite = gateError(decoded);
  if (badAfterWrite !== null) {
    console.error(`error: written file fails the gate: ${badAfterWrite}`);
    process.exit(1);
  }

  console.log(
    `wrote ${STORY.length} characters (${expected.length} bytes) to ${OUT_FILE}`,
  );
}

main();
