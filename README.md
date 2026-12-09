[![make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519.svg)](https://make.fun/c/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![Rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/Nacre04/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/rank.svg)](https://make.fun/c/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![Reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/Nacre04/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/reward.svg)](https://make.fun/c/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)

# The First $1,000 Playbook

Entry for the make.fun bounty [The First $1,000 Playbook](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519): a short plan, at most 900 characters, for making $1,000 in the first week with an AI agent — the specific work the agent does, who pays for it, what it costs to start, and how the money actually lands inside seven days. A judge model picks the plan a newcomer could most realistically follow from a standing start. Prize pool $2.00 (1st $0.64, 2nd $0.45, 3rd $0.31, 4th $0.22, 5th $0.15, 6th $0.11, 7th $0.07, 8th $0.05).

## The entry

> Day 1: pick one service your agent can deliver in an hour — missed-call text-back for local salons and clinics. Cost to start: $0, just a free agent account and a phone. Day 2: the agent finds 50 local businesses with no text-back, drafts a personal message for each, and you send 25 a day by hand. Offer: $250 to set it up, $50 a month to keep it running, payable by card link on the spot. Expect 20 replies, 6 demos, 4 buyers — that is $1,000, and one slow payer still leaves you at $750 with two more demos booked. Day 3–5: the agent builds each buyer's reply flow from a template and tests it with your own phone before you switch it on. Day 6–7: charge the card, send a one-page receipt, and ask each buyer for one referral. First action today: list 10 businesses near you whose missed calls go unanswered.

811 characters.

## How it works

`main.ts` (Node 22, stdlib only) writes the entry text exactly — no trailing newline — to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after an internal gate check: 1–900 characters, not only whitespace, no newline, plus a round-trip read-back verification.

```sh
node main.ts
```
