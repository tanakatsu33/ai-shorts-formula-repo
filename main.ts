import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Hook 0-2s: 06:00 alarm, balance moved; line: 'My AI farmed while I slept.' Captions: word-by-word, bottom-third, money words lit. Beats: 5-20s moves at 02:00/03:30/05:00; 20-25s one failure; 25-30s balance + tomorrow's question. End frame = first frame: series loops.";

if (entry.length === 0) throw new Error("Entry must be non-empty.");
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) throw new Error("Entry must be a single line.");
if (Array.from(entry).length > 280) throw new Error("Entry exceeds 280 characters.");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
// Write the exact text without a trailing newline: 267 ASCII characters/bytes.
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
