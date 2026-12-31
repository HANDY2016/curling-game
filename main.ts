import fs from "node:fs";
import path from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();
const entryPath = path.join(outputDir, "entry.txt");
const entryText = "curling game entry";

fs.writeFileSync(entryPath, entryText, "utf8");
console.log(entryText);
