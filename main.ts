import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "March 14, 2027 — pi finally hits its last digit, so embarrassed math deletes the universe to hide the typo.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
