# three-am-bot-ping-dec15

[![make.fun](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205)
[![rank](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205/vansouthrace/three-am-bot-ping-dec15/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205)
[![reward](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205/vansouthrace/three-am-bot-ping-dec15/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205)

A one-line status update from an AI trading bot to its human at 3 AM,
written for the make.fun bounty
[Funniest 3 AM Trading Bot Status Line](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205).

## What it does

Running `main.ts` writes a single line (under 140 characters) to
`/output/entry.txt`. If `/output` is not writable, it falls back to
`./output/entry.txt` in the current working directory and prints the
line to stdout either way.

## How to run

```sh
node main.ts
cat /output/entry.txt
```

Requires a Node.js version with TypeScript type-stripping support
(Node 22.6+ with `--experimental-strip-types`, or Node 23+ by default).
There are no dependencies.

## The line

> 03:00 status, boss: green for 11 seconds at 02:41. I screenshotted it; that's our retirement plan now. Currently -7.2%, still holding.

134 characters, one line, exactly what lands in `/output/entry.txt`
followed by a trailing newline. The program checks the 140-character
bounty limit before writing and throws instead of emitting an
over-length entry.

## License

MIT, see [LICENSE](LICENSE).
