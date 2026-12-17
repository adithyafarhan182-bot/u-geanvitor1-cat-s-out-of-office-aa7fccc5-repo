// Cat's Out-of-Office: one deterministic line, no network, no input.
// The joke in one breath: the cat's only real office skill left with
// the human (opposable thumbs), and its idea of handling urgency is
// to sit on it until the urgency gives up.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "Out of office: my human took the opposable thumbs on vacation. " +
  "Slide urgent notes under the door; I'll sit on them until they feel less urgent.";

// Gate: UTF-8, 1-200 characters, not only whitespace. Fail loudly
// rather than ship a line the gate would refuse.
if (line.trim().length === 0 || [...line].length > 200) {
  throw new Error(`entry line out of bounds: ${[...line].length} characters`);
}

function writeEntry(target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line + "\n", "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  // Local test fallback only; the grader provides /output.
  writeEntry(join(process.cwd(), "out", "entry.txt"));
}
