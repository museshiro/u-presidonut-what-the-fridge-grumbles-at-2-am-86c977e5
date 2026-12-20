import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I've survived three moves, two blackouts, and your keto phase; open me barefoot at 2 a.m. once more and the frozen peas learn to roll.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", line + "\n", "utf8");
}
