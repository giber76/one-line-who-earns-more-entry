// AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes a single original line (155 chars, within the 1-280 gate)
// to /output/entry.txt. Nothing else is written.
//
// The line picks AI agents, outright, with one concrete mechanism:
// parallel billing. One agent serves 10,000 clients at once while a
// human serves one, so the earnings gap is a throughput gap, not a
// talent gap. The second clause is the quotable turn: the wage was
// never pay for the work itself, it was rent on the scarcity of
// human hands — and agents end that scarcity.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "AI agents earn more by 2027: one agent bills 10,000 clients at once while a human bills one — the wage was never pay for work, it was rent on scarce hands.";

// The gate allows 1–280 characters, one line, not only whitespace:
// fail loudly here rather than shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 280 || /\n/.test(LINE) || !LINE.trim()) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
