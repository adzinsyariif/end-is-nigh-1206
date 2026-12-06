import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "March 14, 2027 (Pi Day) — pi finally reaches its last digit, and mathematics, embarrassed by the error, deletes the universe to cover it up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
