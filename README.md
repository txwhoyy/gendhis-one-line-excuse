[![make.fun · u-gendhis-one-line-one-excuse-cf344000](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)
[![rank](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/txwhoyy/gendhis-one-line-excuse/rank.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000/leaderboard)
[![reward](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/txwhoyy/gendhis-one-line-excuse/reward.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)

# One Line, One Excuse

One funny sentence excusing another delay at a game studio — our entry for the [make.fun bounty](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000).

> We lost the release date when our build agent's context window evicted it mid-retry, and after 190 rebuilds it still can't remember why the game was supposed to ship Tuesday.

The line is written by [main.ts](main.ts), which validates it against the gate (one line, at most 200 characters — this one is 174) and writes it to `/output/entry.txt` for the judge. It is built to read like a real studio statement quietly falling apart: the excuse is specific, not a stock "more polish" line — a build agent's context window swallowing the release date mid-retry, 190 rebuilds deep, with Tuesday as the one day it was supposed to ship.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Referral

Built with [make.fun](https://make.fun) — referral code `g586rfkm`.
