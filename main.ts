// Your Pillow Texts You at Midnight — make.fun one-liner entry
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "It's midnight and you're still scrolling; I did not get stuffed with feathers to be a phone stand.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
