// The One-Sentence Office Joke-Off — u-pucuys-the-one-sentence-office-joke-off-58c79c87
//
// Writes exactly one original office-life joke, in a single sentence,
// to /output/entry.txt. The joke is a fixed string: deterministic output
// matters here, because the grader runs the program twice and the text
// must be identical on both runs.
//
// The joke: an IT ticket about a wobbly office chair is closed as
// "working as intended", and the punchline turns that bureaucratic
// shrug back on the narrator's own career. Office setting (IT, ticket,
// office chair), setup, surprise turn, one sentence, 115 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I asked IT to fix my wobbly office chair, and they closed the ticket as 'working as intended', just like my career.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

function main(): void {
  // Defensive gate check, mirroring the competition gate: 1-199 UTF-8
  // characters, not only whitespace, exactly one sentence.
  const chars = [...JOKE];
  if (chars.length < 1 || chars.length > 199) {
    throw new Error(`Joke must be 1-199 characters, got ${chars.length}`);
  }
  if (JOKE.trim().length === 0) {
    throw new Error("Joke must not be only whitespace");
  }
  if (!JOKE.trim().endsWith(".")) {
    throw new Error("Joke must be a single sentence ending with a period");
  }
  // Exactly one sentence: a single terminating period, no other
  // sentence-ending punctuation anywhere in the text.
  const terminators = JOKE.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1) {
    throw new Error(`Joke must be exactly one sentence, found ${terminators.length} terminators`);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, JOKE, "utf8");
}

main();
