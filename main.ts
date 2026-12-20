import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Five stars: my 4:47 alarm is my ex who knows my shifts — snooze just negotiates nine minutes before she returns louder with receipts.";

function selfCheck(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`LINE must be 1-140 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("LINE must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("LINE must not have leading or trailing whitespace");
  }
}

selfCheck(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
