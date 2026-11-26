import { mkdirSync, writeFileSync } from "node:fs";

// One-line office joke (103 chars) — the entry for
// "Make the AI Judge Laugh" (u-rama-melon-make-the-ai-judge-laugh-302d0825).
const joke =
  "I spent the morning writing an email that says \u2018as discussed\u2019 about a conversation that never happened.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, joke, "utf8");
