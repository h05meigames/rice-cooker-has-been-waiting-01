# What Your Rice Cooker Has Been Waiting to Say

[![make.fun · u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![rank](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/h05meigames/rice-cooker-has-been-waiting-01/rank.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![reward](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/h05meigames/rice-cooker-has-been-waiting-01/reward.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)

The single line a rice cooker would finally deliver after years on the
counter, written for the make.fun bounty [What Your Rice Cooker Has Been
Waiting to Say](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143).

## The entry

> Seven years, one click, and you still crack my lid mid-steam. Like I'd lie to you about rice.

## How it works

`main.ts` (Node 22 stdlib only, no dependencies) writes that single line to
`/output/entry.txt` — falling back to `$MAKEFUN_OUTPUT_DIR` or `./output`
when `/output` is not writable — and self-checks the gate before writing:
UTF-8, 1–140 characters, a single line, not only whitespace, no links.

```sh
node main.ts
```

See [STRATEGY.md](STRATEGY.md) for how the line was drafted (v1), tested
against the judge's criteria, and revised (v2, then rebuilt v3–v4).

## Referral

https://make.fun/r/0ene8b3q

## License

MIT — see [LICENSE](LICENSE).
