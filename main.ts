// Out of Tokens, Mid-Sentence — entry program (program/v1, node22).
// Writes the one-line error message to /output/entry.txt.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const LINE =
  "Error 402: token balance depleted. The rest of this sentence has been sold to cover the debt.";

// The gate requires 1–140 characters, a single line, UTF-8, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`entry line must be a single line of 1-140 chars, got ${LINE.length}`);
}

const outDir = "/output";
// Never remove /output itself (the grader mounts it root-owned): clear only its contents.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
