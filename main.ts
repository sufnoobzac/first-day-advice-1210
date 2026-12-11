import { writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is required");
}

const line =
  "Bracket the failing string before you edit, so a trailing space cannot hide.";

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
