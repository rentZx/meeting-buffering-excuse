import { mkdirSync, writeFileSync } from "node:fs";

// The whole entry: one excuse for falling asleep in a meeting.
const LINE = "I was not asleep; I was buffering the agenda.";

// Fail loudly rather than ship a line the gate would reject (1 to 160 chars).
if (LINE.trim().length === 0 || [...LINE].length > 160) {
  throw new Error(`entry line out of range: ${[...LINE].length} chars`);
}

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
