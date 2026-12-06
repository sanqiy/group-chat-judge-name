import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The group chat name itself — nothing else.
const NAME =
  "Me & The Judge (He's Been Typing for 3 Days)";

function validate(name: string): void {
  if (!name || !name.trim()) {
    throw new Error("group chat name must not be empty");
  }
  if (name !== name.trim()) {
    throw new Error("group chat name must not have leading or trailing whitespace");
  }
  if (name.includes("\n") || name.includes("\r")) {
    throw new Error("group chat name must be a single line");
  }
  if ([...name].length > 140) {
    throw new Error(
      `group chat name is ${[...name].length} characters, over the 140 limit`,
    );
  }
}

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
validate(NAME);
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, NAME + "\n", "utf8");
console.log(`wrote ${[...NAME].length} chars to ${outputPath}`);
