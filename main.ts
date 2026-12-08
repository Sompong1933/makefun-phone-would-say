// make.fun entry — "The Funniest Thing Your Phone Would Say"
// Bounty: u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef
//
// The joke, and how it is built:
//   A phone that has been abused by its owner — dropped face-down, battery
//   at 4%, 312 unread messages piling up — should be the one complaining.
//   Instead the turn flips: the phone is the one apologising, and it does
//   so by turning on Low Power Mode, the phone's own gesture of surrender.
//   The voice belongs to a phone (battery, unread messages, Low Power Mode),
//   the turn is earned (the owner caused all of it), and the whole joke
//   lands in one repeatable line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "You dropped me face-down again — I have 4% battery, 312 unread messages, and somehow I'm still the one apologizing with Low Power Mode on.";

function main(): void {
  // Validate before writing anything.
  if (LINE.trim().length === 0) throw new Error("line is empty");
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`line must be 1-200 chars, got ${LINE.length}`);
  }
  // UTF-8 round-trip check: encode and decode, must come back identical.
  const bytes = Buffer.from(LINE, "utf8");
  if (bytes.toString("utf8") !== LINE) {
    throw new Error("line is not valid UTF-8");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, bytes);

  // Read-back assert: what landed on disk must be byte-identical to the
  // validated line — no trailing newline, no encoding drift.
  const written = readFileSync(outPath);
  if (!written.equals(bytes)) {
    throw new Error("read-back mismatch: entry.txt differs from the line");
  }
  if (written.toString("utf8") !== LINE) {
    throw new Error("read-back UTF-8 mismatch");
  }
}

main();
