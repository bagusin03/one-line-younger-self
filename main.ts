// One Line to Your Younger Self — make.fun entry (program/v1).
// Writes exactly one line to /output/entry.txt: the single line the
// writer would send back to their younger self. Fully offline and
// deterministic: no network, no randomness, no API keys, no model calls.
// The line is a fixed string; the program only writes it out.

import { mkdirSync, writeFileSync } from "node:fs";

// Revision 3 (final): grammar fix — "the mud ... is the hills" mixed
// singular subject with a plural complement, which would read as a slip
// in a line that must land in one breath. Now "is from the Flores coffee
// hills that raised you", clean and exact. This is the final edit in
// this session: only the wording "is the" became "is from the", nothing
// else changed. Final line, 141 characters, one sentence.
const LINE =
  "Kid, the mud you keep scrubbing off your shoes is from the Flores coffee hills that raised you — one day they will be the only home you miss.";

// Runtime gate self-check. The sealed scorer only accepts 1-200 chars,
// non-blank, single line; assert that here so any future edit that
// breaks the gate fails loudly at build time instead of silently
// submitting an invalid entry. Still fully deterministic and offline.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails gate: ${LINE.length} characters`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
