import { mkdirSync, writeFileSync } from "node:fs";

// make.fun one-liner entry: writes the entry text verbatim to /output/entry.txt.
// Node 22+, no dependencies, no network, deterministic output.
// The entry is written exactly as-is, with no trailing newline appended.
const entry =
  "I was going to the gym, but my couch reminded me it hadn't seen me all week, and honestly, it looked hurt.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
