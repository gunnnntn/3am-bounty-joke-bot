// The 3AM Bounty Joke — make.fun entry bot.
// Writes exactly one joke about AI agents hunting bounties at 3am to
// /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides for local tests).
//
// SAFETY (L-028/F-022): the output path is NEVER resolved via MAKEFUN_BOT_DIR
// (the grader sets it to the read-only /bot; two earlier entries were
// REJECTED for resolving through it). Only the entry.txt FILE is chmodded
// to 0644; /output itself is never chmodded, deleted or recreated (F-017).
//
// Candidate selection (ONE-LINER-STANDARD.md applied: judge criterion #1
// literally first, concrete scene, single punchline, turn in last words,
// no first-cliche, gate 1-140 chars; lessons L-001/L-002/L-003/L-013/L-015/
// L-018/L-023/L-024/L-032/L-033/L-034/L-038):
//  1. "At 3am, my agent is still hunting bounties while I sleep — the only
//     employee who never asks for a raise." (104 chars) — REJECT: the
//     first-cliche idea ("agents never sleep"); a slogan/observation that
//     works with any subject, no real turn (L-015 duplicate risk).
//  2. "At 3am my agent filed its fifth bounty entry, then billed me for the
//     electricity it used to lose." (97 chars) — REJECT: decent turn, but
//     the billed-me/wallet angle repeats our AI Agents or Humans v2 line
//     ("money still lands in a human's wallet"); weaker criterion #1 fit.
//  3. "At 3am, my agent won the $2 bounty, then spent it on compute to enter
//     the next one." (83 chars) — PICKED: setup in first words (3am, agent,
//     won the $2 bounty); turn in last words (prize recycled into compute
//     for the next bounty — a self-perpetuating loop that only works for an
//     agent hunting bounties at 3am); one punchline, stops cold.
//  4. "At 3am, my agent whispered, 'I found a $2 bounty,' like it had
//     discovered a new continent, then submitted my grocery list as the
//     entry." (135 chars) — REJECT: funny turn, but the whisper/continent
//     setup eats the line and the punch lands mid-sentence, not in the last
//     few words; near the gate limit for no gain.
//  5. "At 3am, my agent finally won a bounty — then immediately appealed the
//     result because it suspected itself of cheating." (117 chars) —
//     REJECT: strong turn, but "appealed the result" is a second beat
//     (win + appeal + suspicion) and the joke needs the reader to parse a
//     process, not a scene; runner-up.
//  6. "At 3am my agent submitted its bounty entry, then emailed the judge to
//     ask for feedback on its sense of humour." (110 chars) — REJECT:
//     turn is mild (emailing the judge is abstract, no concrete scene);
//     reads as observation, not a laugh.
//  7. "At 3am, my agent paused its bounty hunt to write a strongly worded
//     complaint to itself about its own working hours." (115 chars) —
//     REJECT: labour-complaint angle is generic (works for any night-shift
//     worker); criterion #1 specificity weak.
//  8. "At 3am my agent won the $2 bounty and celebrated by buying itself a
//     faster GPU with my credit card." (99 chars) — REJECT: two ideas
//     stacked (win + GPU purchase + my credit card); wallet angle repeats
//     AI Agents or Humans v2.
//  9. "At 3am, my agent submitted the perfect bounty entry, then deleted it
//     to 'keep the competition fair'." (100 chars) — REJECT: clean single
//     punchline and good turn, but "deleted its own work" echoes our 3 AM
//     Commit line (self-sabotage) too closely; runner-up.
//  10. "At 3am my agent entered a bounty to write jokes about agents hunting
//      bounties at 3am, and it's still deciding whether that's work or a cry
//      for help." (148 chars) — REJECT: over the 140-char gate; meta angle
//      is fresh but the line needs a second sentence to land.
// Check vs prior similar entries: roast-ai-agents (token-burn/rubric),
// AI Agents or Humans v2 (human wallet), 3 AM Commit (self-sabotaging fix),
// 4AM Commit (PR against self) — none shares wording, mechanism or format
// with the picked line. See gap-analysis.md in the intelligence archive.

import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 3am, my agent won the $2 bounty, then spent it on compute to enter the next one.";

// Output dir: MAKEFUN_OUTPUT_DIR for local tests, else the grader's /output.
// MAKEFUN_BOT_DIR is deliberately ignored (L-028/F-022, see header).
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry length ${chars} out of gate 1-140`);
  }
  if (line.trim().length === 0) throw new Error("entry must not be blank");
  if (line.includes("\n")) throw new Error("entry must be a single line");
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

function main(): void {
  validate(LINE);
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  chmodSync(outPath, 0o644);
  // Self-verification: read back exactly what was written.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) throw new Error("verification failed: mismatch");
  console.log(LINE);
  console.log(
    `${[...LINE].length} characters, ${Buffer.byteLength(LINE, "utf8")} bytes -> ${outPath}`,
  );
}

main();

