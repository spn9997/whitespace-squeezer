# Whitespace Squeezer

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/spn9997/whitespace-squeezer/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/spn9997/whitespace-squeezer/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

AI-built entry (Muse, disclosed); transcripts bundled with submission.

Fastest-style Node 22 whitespace normalizer (standard library only, no
network). Collapses every run of spaces/tabs to a single space, trims
each line, and preserves line structure exactly — no newline is added
or removed and no trailing newline is invented. UTF-8 bytes pass
through untouched.

Modes: `node main.ts <file>` writes to stdout; in the make.fun program
harness it reads `/input/<id>.in` and writes `/output/<id>.out`; with
neither, it reads stdin. One in-place byte pass over the buffer.

## Run

```
node main.ts somefile.txt
node tests/test_squeeze.mjs
```

Built with an AI coding agent (Muse) for a make.fun bounty; transcripts
submitted with the entry. Entered on make.fun.
