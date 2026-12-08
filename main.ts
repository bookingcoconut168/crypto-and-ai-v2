import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 2027, the first independent audit will show under 1% of x402's 200 million payments came from a real AI agent — the machine economy was mostly scripts all along.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
