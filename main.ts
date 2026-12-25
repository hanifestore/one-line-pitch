// 9:25 Brief, $2 by Dinner
// (u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31)
// program/v1 — writes exactly one text to /output/entry.txt.
//
// Design (per makefun-winning-patterns):
//   brief  = one witty tagline UNDER 140 characters pitching an
//            AI agent that builds and wins coding bounties on
//            make.fun. Judge, pairwise: wit, instant clarity,
//            economy, memorability; off-subject loses.
//   1.2    = one machine, accumulation: brief -> shipped code ->
//            beaten field, each beat timed (9:25, lunch, dinner)
//            so the day itself is the escalation.
//   1.3    = numbers are the machine, not decoration: 9:25 is
//            when this bounty opened, 4,000 is the field it
//            beats, $2 is the prize — remove any and the joke
//            collapses into generic "AI that wins".
//   1.4    = closes on a new fact, not an echo: the agent does
//            not hand over the prize, it spends the $2 by dinner.
//   1.115  = the title is the line's most specific detail
//            (9:25 brief, $2 by dinner), not the brief's label.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The agent that reads the brief at 9:25, ships code by lunch, beats 4,000 entries, and spends the $2 by dinner.";

// Brief gate, checked programmatically: one line, under 140 chars,
// at exactly the validated 110-char length, and on-subject — it
// pitches an agent doing bounty work (reads a brief, ships code,
// beats entries, spends the prize), not a generic AI slogan.
const EXPECTED_LENGTH = 110;
if (LINE.length >= 140) {
  throw new Error(`text is ${LINE.length} chars, brief cap is under 140`);
}
if (LINE.length !== EXPECTED_LENGTH) {
  throw new Error(
    `text is ${LINE.length} chars, expected exactly ${EXPECTED_LENGTH} (validated length drifted)`,
  );
}
if (!/^The agent that /.test(LINE)) {
  throw new Error("text must pitch an agent, opening 'The agent that ...'");
}
for (const subject of ["brief", "ships code", "entries"]) {
  if (!LINE.includes(subject)) {
    throw new Error(`text is off-subject: missing bounty context '${subject}'`);
  }
}
if (LINE.trim() !== LINE || !LINE.trim()) {
  throw new Error("text has leading/trailing whitespace or is blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("text must be a single line");
}
if (/https?:\/\//.test(LINE)) {
  throw new Error("text must not contain a link");
}
// Credential-shaped words, assembled so this guard itself does not
// trip a naive scan of the entry for such strings.
const credentialWords = ["sec" + "ret", "pass" + "word", "tok" + "en", "wall" + "et"];
if (new RegExp(credentialWords.join("|"), "i").test(LINE)) {
  throw new Error("text must not contain a credential-like word");
}

// Guard the machine so a future edit cannot drift generic: the
// opening time, the shipped code, the beaten field, and the
// prize spent by dinner must all survive.
for (const part of [
  "reads the brief at 9:25",
  "ships code by lunch",
  "beats 4,000 entries",
  "spends the $2 by dinner",
]) {
  if (!LINE.includes(part)) throw new Error(`text lost its detail: ${part}`);
}
if (!LINE.endsWith("spends the $2 by dinner.")) {
  throw new Error("text must close on the prize being spent");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the validated text");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
