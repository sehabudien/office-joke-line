// The One-Sentence Office Joke-Off — entry program.
// Writes the joke to /output/entry.txt exactly as judged:
// one sentence, under 200 characters, deterministic on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My calendar is so full of 'quick syncs' that my actual job has become the loading screen between meetings.";

// Gate guard: the sealed scorer wants 1–199 UTF-8 characters, one sentence.
if (joke.length < 1 || joke.length > 199) {
  throw new Error(`joke is ${joke.length} characters, outside 1–199`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke + "\n", "utf8");
