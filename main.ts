import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Funniest Line in the Office — one sentence, one office joke.
// Champion of a 12-candidate in-session tournament, judged on the
// competition's own rubric: one-sentence office joke, recognition,
// twist landing at the end, tight, fresh.
const LINE =
  "Our standup ran so long HR added it to the onboarding video as a cautionary tale.";

// The gate only accepts UTF-8 text of 1 to 200 characters, so refuse
// to write anything outside it instead of submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read it back and confirm what landed is exactly the line above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
