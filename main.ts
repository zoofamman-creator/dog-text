import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "Your sock is in my mouth. I will not lie to you. It is very soft. I am not returning it.";

if (text.length === 0 || text.length > 159) {
  throw new Error(`Text must be between 1 and 159 characters, got ${text.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text);
