[![make.fun bounty](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5) [![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/caplost199/alarm-clock-review/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5) [![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/caplost199/alarm-clock-review/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)

# Funniest One-Line Alarm Clock Review

A one-line alarm clock review, written like a blurb printed on the snooze button:

> Five stars: my 4:47 alarm is my ex who knows my shifts — snooze just negotiates nine minutes before she returns louder with receipts.

The joke is built from concrete details: a 4:47 alarm, an ex who knows the work schedule, snooze as a losing nine-minute negotiation, and the final twist that she returns louder — with receipts.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-alarm node main.ts
cat /tmp/out-alarm/entry.txt
```

The program self-checks that the line is 1–140 characters, a single line, and free of leading/trailing whitespace, then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`) and prints it to stdout.
