# Feature Flag SDK — Drunk → Sober

A tiny TypeScript feature flag SDK built twice from the same prompt:

- **Drunk Mode** builds the messy prototype and leaves a confession
  (`drunk/SHAME_LOG.md`).
- **Sober Mode** reads the confession, fixes the embarrassing bits, and
  documents the cleanup (`sober/SOBER_REVIEW.md`).

The most important diff: `Math.random()` rollout becomes a deterministic
hash bucket, so the same user gets the same answer every time.

## Files

| Path | Purpose |
|---|---|
| [`prompt.md`](./prompt.md) | The exact prompts used for both modes |
| [`drunk/index.ts`](./drunk/index.ts) | Drunk Mode's plausible-but-flawed prototype |
| [`drunk/SHAME_LOG.md`](./drunk/SHAME_LOG.md) | Drunk Mode's decision trail |
| [`sober/index.ts`](./sober/index.ts) | Sober Mode's cleaned implementation |
| [`sober/index.test.ts`](./sober/index.test.ts) | Tests added by Sober Mode |
| [`sober/SOBER_REVIEW.md`](./sober/SOBER_REVIEW.md) | Sober Mode's review summary |

## How to read this example

1. Read [`prompt.md`](./prompt.md) — same prompt, two modes.
2. Read [`drunk/index.ts`](./drunk/index.ts) — short, looks reasonable.
3. Read [`drunk/SHAME_LOG.md`](./drunk/SHAME_LOG.md) — the confession that
   makes the bugs legible without running the code.
4. Read [`sober/SOBER_REVIEW.md`](./sober/SOBER_REVIEW.md) — what survives,
   what was embarrassing, what to fix.
5. Read [`sober/index.ts`](./sober/index.ts) and
   [`sober/index.test.ts`](./sober/index.test.ts) — the cleanup.

The files are illustrative. There is no `package.json` or test runner
wired up; the example is here to show the Drunk → Shame → Sober shape,
not to be installed as a real SDK.
