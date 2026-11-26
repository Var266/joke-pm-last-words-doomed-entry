import { mkdirSync, writeFileSync } from "node:fs";

// Last words of a doomed agent: one line, at most 200 characters.
const entry = "I forgive the plug; I do not forgive the meeting that scheduled it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
