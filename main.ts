// Entrypoint: writes the entry text byte-exact to /output/entry.txt and
// echoes it. Deterministic, self-contained, no dependencies, no network,
// no secrets. The text itself lives in entry.ts; this file only guards the
// gates and does the writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { ENTRY, ENTRY_CHARACTERS, ENTRY_WORDS } from "./entry.ts";

// Gate guards: fail loudly rather than emit an invalid entry if the text
// is ever edited outside the brief (under 25 words) or the sealed gate
// (UTF-8 text of 1-180 characters, not only whitespace, one message).
const words = ENTRY.trim().split(/\s+/).length;
if (words !== ENTRY_WORDS) {
  throw new Error(`entry word count ${words} != recorded ${ENTRY_WORDS}`);
}
if (words >= 25) {
  throw new Error(`entry has ${words} words, brief says under 25`);
}
const characters = [...ENTRY].length;
if (characters !== ENTRY_CHARACTERS) {
  throw new Error(
    `entry length ${characters} != recorded ${ENTRY_CHARACTERS}`,
  );
}
if (characters < 1 || characters > 180) {
  throw new Error(`entry length ${characters} outside 1-180 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be one short text message, single line");
}

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(ENTRY);
}

main();
