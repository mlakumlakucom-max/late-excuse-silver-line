import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line =
  "Sorry I'm late — my alarm went off on time, I just negotiated five more minutes and lost badly.";

function validate(text: string): void {
  if (text.length + 1 > 140) {
    throw new Error(`Entry too long: ${text.length + 1} chars including newline (max 140)`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must be trimmed");
  }
  if (text.includes("  ")) {
    throw new Error("Entry must not contain double spaces");
  }
  if (!/[.!?]$/.test(text)) {
    throw new Error("Entry must end with terminal punctuation");
  }
}

validate(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
console.log(`${line.length + 1} chars including newline`);
console.log(line);
