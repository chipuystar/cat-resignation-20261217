import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Dear Management, I resign over the empty 6 a.m. bowl, closed bathroom door, and mid-yawn photos; I shall remain as a consultant, payable in chicken.";

const words = line.trim().split(/\s+/).filter(Boolean);
if (!line.trim() || line.includes("\n") || line.length > 200 || words.length > 25) {
  console.error(`Invalid entry: ${words.length} words, ${line.length} characters`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
