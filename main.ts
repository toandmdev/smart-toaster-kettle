// What Your Smart Toaster Thinks: a smart toaster's secret thought about its owner.
// The punch sits in the last words: the toaster noticed the second, lighter slice,
// and it only told the kettle. Writes the one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Nine years: one slice, setting 4. This morning: two, one of them lighter, and he hummed. I've told no one. Well, the kettle.";

// The gate: UTF-8 text of 1 to 160 characters, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 160 || line.trim() === "") {
  throw new Error(`entry must be 1-160 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars`);
