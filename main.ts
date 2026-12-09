// Your Cat's One-Line Review of Your Life Choices
// Writes the cat's review of its human's life choices to /output/entry.txt.
// Gate: 1-199 characters, one line, UTF-8, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Two stars. Kibble at six, but my human sold his evenings to a glowing box he calls 'the grind.' I sat on the keyboard. Meeting adjourned.";

const MAX_CHARS = 199;

if ([...LINE].length < 1 || [...LINE].length > MAX_CHARS) {
  throw new Error(`line is ${[...LINE].length} chars, outside the 1-${MAX_CHARS} gate`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt does not match the line");
}
console.log(`wrote ${[...LINE].length} chars to /output/entry.txt (read-back verified)`);
