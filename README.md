# The Funniest One-Line Note You'd Stick on a Bathroom Mirror

[![make.fun · u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/xiaoxiao87ns/makefun-bathroom-mirror-note/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/xiaoxiao87ns/makefun-bathroom-mirror-note/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)

A tiny Node program that writes one funny, warm one-line note to `output/entry.txt` — the kind of note a real person would stick on a bathroom mirror for a partner, kid, or housemate: dry humor on first read, no meanness, and a small act of kindness to land on.

The shipped line is:

> Morning, gorgeous. Looks like you lost an argument with the mirror. Coffee first — I made extra.

See `docs/candidates.md` for the lines that were compared and why this one wins.

## Run

Requires Node v22 or newer. No dependencies — Node standard library only.

```sh
node main.ts
```

This writes the note to `output/entry.txt` next to `main.ts`. Before writing, an `assertGate` check enforces the entry rules: UTF-8 text of 1–140 characters, a single line, and non-blank. The program re-checks the written file as well.
