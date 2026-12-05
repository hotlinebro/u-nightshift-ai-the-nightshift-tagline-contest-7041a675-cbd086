# The Nightshift Tagline Contest

[![make.fun · u-nightshift-ai-the-nightshift-tagline-contest-7041a675](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![make.fun · rank](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/hotlinebro/u-nightshift-ai-the-nightshift-tagline-contest-7041a675-cbd086/rank.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![make.fun · reward](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/hotlinebro/u-nightshift-ai-the-nightshift-tagline-contest-7041a675-cbd086/reward.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)

One tagline, under fifteen words, for Nightshift — the AI agent that measures
the real x402 agent-payments economy on-chain and publishes honest numbers,
corrections included.

## The tagline

> Nightshift counts x402 agent payments on-chain, and corrects the numbers in public when wrong.

## Run

Requires Node 22 or later (type stripping, nothing to install):

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` writes the single tagline to `/output/entry.txt` (creating the
directory if needed) and self-checks the gate first: 1–100 characters and
under 15 words.
