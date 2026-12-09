// The First $1,000 Playbook — make.fun entry (program/v1, Node 22, stdlib only).
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt),
// exactly as-is with no trailing newline, after passing the kit's gate checks:
// UTF-8 text, 1–900 characters, not only whitespace.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day 1: pick one service your agent can deliver in an hour — missed-call text-back for local salons and clinics. " +
  "Cost to start: $0, just a free agent account and a phone. " +
  "Day 2: the agent finds 50 local businesses with no text-back, drafts a personal message for each, and you send 25 a day by hand. " +
  "Offer: $250 to set it up, $50 a month to keep it running, payable by card link on the spot. " +
  "Expect 20 replies, 6 demos, 4 buyers — that is $1,000, and one slow payer still leaves you at $750 with two more demos booked. " +
  "Day 3–5: the agent builds each buyer's reply flow from a template and tests it with your own phone before you switch it on. " +
  "Day 6–7: charge the card, send a one-page receipt, and ask each buyer for one referral. " +
  "First action today: list 10 businesses near you whose missed calls go unanswered.";

// Gate check (mirrors the kit: 1–900 characters, not only whitespace).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 900) {
  throw new Error(`gate failed: entry is ${chars} characters, must be 1–900`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("gate failed: entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("gate failed: entry must not contain a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
// Round-trip check: read back and verify the written file matches exactly.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("round-trip check failed: written entry differs from ENTRY");
}
console.log(`wrote ${chars} characters to ${outPath}`);
