import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Line in the Office — one sentence, one office joke.
// Champion of a 12-candidate in-session tournament, judged on the
// competition's own rubric: one-sentence office joke, recognition,
// twist landing at the end, tight, fresh.
const LINE =
  "Our standup ran so long HR added it to the onboarding video as a cautionary tale.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
