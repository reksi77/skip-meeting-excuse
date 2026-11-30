// The Funniest Excuse for Skipping a Meeting
// make.fun bounty: u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334
//
// Writes one line — a parent's deadpan excuse, a hamster loose inside
// the piano — to /output/entry.txt. The sealed gate requires UTF-8
// text of 1-140 characters, not only whitespace, so the line is written
// with no trailing newline and its length is checked before writing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "My son's hamster escaped and is somewhere inside the piano, so I have to stay and listen for it.";

// The gate counts characters, not bytes; the line is plain ASCII here, so
// both counts agree. Fail loudly instead of writing an entry the gate rejects.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(LINE)) {
  throw new Error("entry must not contain control characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read the file back and refuse to finish unless it matches the line
// byte for byte — the grader runs the program twice and gates the file,
// so a silent write failure must never pass as success.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk does not match the entry line");
}
