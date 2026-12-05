// rice-cooker-has-been-waiting-01 — "What Your Rice Cooker Has Been Waiting to Say"
// Node 22 stdlib-only. Writes ONE original line in the voice of a rice cooker
// that has watched its person from the counter for years to /output/entry.txt
// (fallback: $MAKEFUN_OUTPUT_DIR or ./output). Deterministic: the same bytes
// on every run.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-140 characters, not only whitespace
//   - one single line, the line itself, spoken by the rice cooker
//
// Judge (pairwise, most important first):
//   1. truly the rice cooker's own voice after years watching its person
//   2. a real laugh from a stranger reading it cold, repeatable to a friend
//   3. one small, specific detail a machine on the counter would notice
//      night after night
//   4. saves its turn for the last few words — ambush, not announcement
//   5. reads cleanly aloud, every word pulling weight
//
// DRAFT v1 — written first, tested locally, then revised in-session (see
// REVISED v2 comment below).
//
// REVISED v2 — fixes real defects in the v1 draft:
//   (1) Criterion 5 (every word pulls weight) + criterion 1 (machine voice):
//       v1 explained its own click — "I've clicked when the rice is done".
//       A machine would never explain its own sound to its owner. v2 cuts
//       the explanation to "one click": the sound IS the voice, and 15
//       characters of dead weight disappear (116 -> 101 chars).
//   (2) Criterion 3 (specific nightly detail): v1's "lift the lid to check"
//       could be any curious cook, any night. v2 adds "mid-steam" — the
//       machine literally feels its steam escaping every single night — and
//       "my lid", the machine's own body being opened against its will.
//   (3) Criterion 4 (ambush): v1 ran the punch on after a comma, so the
//       turn leaked out mid-breath. v2 puts a full stop before it, so the
//       accusation lands as its own beat: "Like I'd lie to you about rice."
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Seven years, one click, and you still lift my lid mid-steam to check. Like I'd lie to you about rice.";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 140) {
    throw new Error(`entry is ${text.length} chars, over the 140-char gate`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain links");
  }
}

function main() {
  selfCheck(ENTRY);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(`wrote ${ENTRY.length} chars (+1 trailing newline) to ${outPath}`);
}

main();
