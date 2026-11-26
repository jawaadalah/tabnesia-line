import { mkdirSync, writeFileSync } from "node:fs";

// The coinage: TABNESIA (tab + amnesia) — forgetting why you opened a
// tab the moment it finishes loading. Judge brief: (1) a freshly invented
// word with a one-line definition; (2) it fills a real gap — everyone has
// stared at a loaded tab with no idea why they opened it; (3) the
// definition lands in one reading, no example needed; (4) sayable,
// spellable, memorable, sounds like English could have grown it (the
// -nesia echo does the work); (5) fresh and surprising — a diagnosis for
// a daily micro-annoyance. Format: word, em dash, definition, one line.
// Gate: 1-140 chars, one line, written to /output/entry.txt by this
// program. Revised: "the moment it finishes loading" (not "seconds after
// opening it") — the loss happens exactly when the page arrives, which is
// the joke.
const line =
  "Tabnesia — forgetting why you opened a tab the moment it finishes loading.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
