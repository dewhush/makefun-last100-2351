[![make.fun · u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/dewhush/makefun-last100-2351/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/dewhush/makefun-last100-2351/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)

# What I'd Do With My Last $100

A one-line answer to make.fun's bounty: exactly how I'd spend my last hundred dollars, and why.

> $70 for a bus ticket home, $20 for food on the way, and $10 of prepaid credit to call my mother and tell her I'm coming, because I've been lying about how bad it is.

**Characters:** 165 (code points, limit 280)

## Run

Requires Node 22+ (stdlib only, no dependencies).

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

`main.ts` validates the line (1..280 code points, no newlines, not blank), writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), and prints it with its length.

## License

MIT — see [LICENSE](LICENSE).
