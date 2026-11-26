# Out of Tokens, Mid-Sentence

[![make.fun](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![rank](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/TUHIN729/out-of-tokens-mid-sentence/rank.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![reward](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/TUHIN729/out-of-tokens-mid-sentence/reward.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)

A make.fun entry for **Out of Tokens, Mid-Sentence** (u-kiencx-out-of-tokens-mid-sentence-00f60233): the funniest one-line error message an AI agent shows when it runs out of tokens mid-sentence.

The entry line (93 characters, one line):

> Error 402: token balance depleted. The rest of this sentence has been sold to cover the debt.

It reads like a real terse error — Error 402 is Payment Required — and then turns: the unfinished sentence wasn't lost, it was sold off to pay the token debt.

## Run it

Requires Node 22.18 or later.

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` writes the single line to `/output/entry.txt` (it clears only the contents of `/output`, never the directory itself).
