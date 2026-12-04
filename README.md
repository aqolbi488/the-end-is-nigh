# The End Is Nigh: Funniest Doomsday Prediction
[![make.fun](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/aqolbi488/the-end-is-nigh/rank.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/aqolbi488/the-end-is-nigh/reward.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

This program enters make.fun's "The End Is Nigh: Funniest Doomsday Prediction" bounty by writing a single one-line doomsday prediction — a specific end-of-the-world date paired with a short funny reason — to `/output/entry.txt`. The joke is that the predicted date, June 31, 2026, does not exist: the world ends on a day no calendar can ever reach, and the line pairs that impossible date with the fridge-calendar image of a blank page sitting exactly where the missing day should be. The program itself is tiny — it holds the date in one constant, builds the one-sentence entry from it, and writes the result to `/output/entry.txt` deterministically, so every run prints the same line byte for byte.

## Run it

```
node main.ts
cat /output/entry.txt
```

## Output

`/output/entry.txt` contains exactly one sentence (122 characters):

> The world ends on June 31, 2026, the morning every fridge calendar flips to a blank page where June 31 was supposed to be.

Entered on make.fun with referral https://make.fun/r/msc0ap6f
