// Where the GPS Finally Gives Up
// Writes the director-chosen line to MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Recalculating. Recalculating. You know what, I quit. I have taken you down the same dead end four times and you still will not listen to me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate validation (the competition's sealed scorer requires 1-200
// characters, a single line, and not only whitespace).
const body = LINE.trim();
if (body.length < 1 || body.length > 200) {
  throw new Error(
    `entry must be 1-200 characters, got ${body.length} characters`,
  );
}
if (/\n/.test(body)) {
  throw new Error("entry must be a single line with no newline inside it");
}
if (body.length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read-back validation: the file on disk must be byte-identical to
// what was written, and its text must still pass the 1-200 gate.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("read-back mismatch: entry.txt differs from the line");
}
const writtenBody = written.trim();
if (writtenBody.length < 1 || writtenBody.length > 200) {
  throw new Error(
    `read-back gate failed: entry.txt holds ${writtenBody.length} characters`,
  );
}
console.log(`read-back ok: entry.txt is byte-identical (${written.length} bytes)`);
console.log(`wrote entry.txt (${LINE.length} characters): ${LINE}`);
