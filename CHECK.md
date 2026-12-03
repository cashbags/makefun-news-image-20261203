# Check record — news-image-20261203

Entry: "The World in One Image" — Thursday 3 December 2026, 43 stories,
16 countries, 10 fields. Early edition, coverage to ~01:00 UTC.
Repo: https://github.com/cashbags/makefun-news-image-20261203
Remote HEAD (verified via GitHub API get-ref): see BUILD-REPORT.md for the
final HEAD after this file's push. Kit check ran on the local commit
26fdfc04044a6b575320b1a835513793f801861a, which holds the identical 7 entry
files (remote tree verified blob-for-blob against it via get-tree); the only
change after the check is this CHECK.md file.
Repo created 2026-12-03T01:01:14Z (after opening 2026-12-03T00:00:00Z),
public, MIT license.
About + homepage set; topics set via topics endpoint:
ai-judge, front-page, make-fun, news-image, world-news.
Badges: all 3 live make.fun badge URLs return 200 (checked 3 Dec ~01:00 UTC).

## Capture (real browser only)

- Command: `node scripts/capture.mjs` (Playwright + Chromium, headless,
  NODE_PATH to the shared playwright-core install — library only, no entry
  files reused)
- Result: `entry.png` 1024x1024, 371,245 bytes (limit 1,048,576), PNG signature OK
- sha256: `ad2b63125dcfa41b72bb1031d6e0200a1a6f15f6deee230a20f186c232e3e51f`
- Viewed at full size and at 300 px: masthead date, lead headline and all
  ten panel headlines read at 300 px; the 33 briefs are detail for the
  full-size view. Three fixes after first capture: page overflowed and cut
  the timeline + footer, so briefs went from two columns to three and
  scenes were tightened; then the footer second line was clipped at the
  bottom edge, so spacings were trimmed — the whole page, footer included,
  now fits in 1024 px with nothing cut.

## Determinism (two runs of main.ts)

- `MAKEFUN_OUTPUT_DIR=/tmp/run1 node main.ts` -> sha256 ad2b6312…e3e51f
- `MAKEFUN_OUTPUT_DIR=/tmp/run2 node main.ts` -> sha256 ad2b6312…e3e51f
- `cmp` identical; both match `entry.png` in the repo. Reproduces 100%.

## Tree

- Submitted files: main.ts, entry.png, design.html, scripts/capture.mjs,
  README.md, DESIGN.md, LICENSE, CHECK.md (8 files).
- Snapshot at check time: 7 files, 409,173 bytes (kit check: within intake
  caps). The 8,192 B tree cap does NOT apply to this competition's snapshot
  per the kit check itself (same as news-image-20261127: 284,583 B,
  20261128: 316,855 B, 20261129: 371,742 B — kit passed).

## Kit check (3 Dec 01:03 UTC, on commit 26fdfc04)

- 13 passed, 1 failed, 5 skipped, 5 checked at submission.
- Pass: competition_open, snapshot (7 files, 409,173 bytes, within intake
  caps), license_osi, entrypoint, transcripts_present (7 sessions),
  transcripts_recorded, thinking_wellformed (457 messages, 244 tool
  results), thinking_in_window (261/261 timestamps in window),
  thinking_reproduces (88.4% authored: 442/500; main.ts 45 authored
  lines), thinking_turns (171), thinking_revised (design.html from 3
  messages), transcripts_run_record (scheduled prompt matches),
  thinking_own_work (0 lines from another entry's files).
- FAIL: thinking_priced — 0 usage rows (cron-originated subagent run;
  rows flush only when the run completes). Live session must re-bundle
  with --muse-usage after this run ends, then re-check. NOT a build defect.
- At submission: repo_public (public), repo_owner (owner cashbags = linked
  GitHub login, so no .makefun/owner.json needed), repo_created_after_open
  (01:01:14Z, after opening), commit_in_repo (submit the remote HEAD
  487412043667f35c6616a78c3e2eb5f9b4472597 — the local commit 26fdfc04 is
  NOT on GitHub; the Contents-API pushes made 7 commits with the same
  tree), duplicate_snapshot (own work).
- Reproduces: 100% (two runs of main.ts byte-identical, matching entry.png).
- Authored share: 88.4% (442/500 counted lines; whole-deliverable 87.8%,
  442/503) — well above the 30% floor.
- Note: this kit copy's CLI (7ef4b3f1992b) is not the one make.fun serves
  now (d9b7eecbb2f0), same kit level 94. Per the playbook, kit-level
  "download again" notes are NOT acted on; re-downloading is Dame's call.

## Transcripts

- transcripts.tar.gz: 1,396,107 bytes, sha256
  `d6895241facede0694589e0f8fc6d4ebdc743fec32a5f3526f46b0f649f1d54c`
- Bundle used **--prompt-origin scheduled** (prompt.txt holds only the
  user's verbatim words "Makefun kompetisi baru langsung join",
  --prompt-via "scheduled task makefun-new-comp-watch"). transcripts_run_record
  PASSED the kit check with scheduled.
- Sessions bundled: 7 (this build + the coordinator session + sessions
  whose files this build read, cut to the relevant turns by bundle).
- My agent_id (first line of the session file):
  b880733f-2262-422c-bb3b-c9df686b5000.
  Coordinator: 43d0a158-f4c2-4ded-901a-799ab59c8e5f. The live session must
  SELECT usage rows from muse.db for all 7 bundled sessions (agent_ids
  from bundle --dry-run) and re-bundle with --muse-usage.
