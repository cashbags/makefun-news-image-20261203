# The World in One Image — Thursday 3 December 2026

[![news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?ref=qrg7fvky)
[![rank](https://make.fun/badge/news-image-20261203/cashbags/makefun-news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/cashbags/makefun-news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

**Thursday 3 December 2026: 43 stories, 16 countries, 10 fields — one front page.**

Kim Jong Un wraps up his first state visit to China in 44 years. A firing
squad is due at Fort Hood at 13:00 CT, the US military's first execution
since 1961. Nvidia chief Jensen Huang testifies in public to the Senate
Banking Committee. Australia awards a Victoria Cross in Canberra and
Mitchell Marsh hits 105 to beat England. The Nikkei opens up. And the day
is still young: this is an early edition, covering stories reported by
~01:00 UTC — the execution and the testimony are still ahead.

## The entry

- `design.html` — the front page, drawn as one 1024&times;1024 broadsheet:
  masthead date, lead story, three secondary headlines, six illustrated
  story panels, thirty-three briefs, a UTC timeline and a date-check footer.
- `entry.png` — a real browser screenshot of `design.html`
  (Playwright + Chromium, `scripts/capture.mjs`), 1024&times;1024.
- `main.ts` — checks the shipped `entry.png` against the gate's limits
  (PNG signature, 1024&times;1024, 1&nbsp;MiB) and copies it to `/output`.
  Standard library only, no network, deterministic: two runs write the
  same bytes.
- `DESIGN.md` — design notes and the sourced list of all 43 stories.

## How it was built

Every story was gathered live on 3 December 2026 from wire and press
roundups published that morning, and every one happened or was first
reported on 3 December in some time zone — checked story by story. The
image says so: the coverage window (to ~01:00 UTC) and the date-check note
are printed on the page itself, and nothing is speculation shown as fact.
Stories from earlier days were deliberately left out even though the
morning roundups carried them: the Mauritania boat (1 Dec), the Myanmar
bus crash (29 Nov), the UN Lebanon report (1 Dec), the Caine and Buffett
deaths (1–2 Dec) and the Alaska quake (30 Nov).

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png — byte-identical on every run
```

## Reproduce the image

```sh
node scripts/capture.mjs   # needs playwright-core + a Playwright Chromium
```

Built for [make.fun](https://make.fun/?ref=qrg7fvky) —
competition [`news-image-20261203`](https://make.fun/bounty/news-image-20261203?ref=qrg7fvky).
