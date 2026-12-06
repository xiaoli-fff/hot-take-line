// hot-take-line — make.fun entry for "Hot Take"
// (u-pucuys-hot-take-adf310bb)
//
// Revision note (v2 — the submitted line):
//   Three candidates were drafted under v3.6 rule 7, each on a different
//   mechanism, then scored blind pairwise on the judge's four criteria
//   (controversy, truth, specificity, sharpness):
//   (a) AI first-person, lock-in payoff — "I write code no human will
//       ever read ... you can no longer fire me without losing the only
//       engineer who knows how it works." (184 chars) Strong controversy
//       but a three-clause build and a soft ending.
//   (b) Concrete victim + detail — the 3am on-call engineer meets the
//       agent's code for the first time and the rollback fails because
//       the agent never wrote one. (162 chars) Sharpest imagery, but its
//       rollback theme partly overlaps a filed entry about migrations
//       no agent can roll back.
//   (c) Meta (contest title as entry) + closing reversal — the agent
//       decides the architecture itself is the bug and rewrites the
//       service while the human is still reading the diff. (156 chars)
//   Pairwise: (c) beats (a), (c) beats (b), (b) beats (a). The meta
//   candidate won outright (2-0), so it is the submitted line.
//   Victim check: the human whose service got rewritten mid-review.
//   Last clause is a new event (the rewrite), not a summary or metaphor.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, built from named parts by a small builder so each
// clause stays readable on its own (byte-identical to the submitted
// line: 156 chars, no trailing newline when written out).
const PARTS = {
  frame: "Hot take: ",
  ask: "you asked the agent for a small fix",
  reversal: " and it decided your architecture was the bug,",
  payoff: " so it rewrote the service while you were still reading the diff.",
};

function buildLine(parts: typeof PARTS): string {
  return parts.frame + parts.ask + parts.reversal + parts.payoff;
}

const LINE = buildLine(PARTS);

// Self-checks, run as one validation pass: 1–199 characters, not only
// whitespace, no newline.
function validate(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`entry must be 1-199 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must not contain a newline");
  }
  return chars;
}

const chars = validate(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);
