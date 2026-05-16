# 🧊 Sober Review

## Morning Assessment

Drunk Mode built something that looks like a feature flag SDK, but the
rollout logic was basically a slot machine. `SHAME_LOG.md` is present in
`drunk/` and was used as the primary input to this review.

The core API is salvageable. The rollout implementation needed immediate
adult supervision.

## What Survives

- The SDK can stay small.
- Boolean flags are enough for the first example.
- Returning `false` for missing flags is acceptable for this demo.
- Percentage rollout is the right feature to showcase.

## What Was Embarrassing

- `Math.random()` made rollout non-deterministic.
- Config validation was skipped.
- There were no tests.
- The flag config was hardcoded into the module.

## Reconstructed Risk Map

| Drunk decision | Risk | Fix |
|---|---|---|
| Used `Math.random()` | Same user gets inconsistent results across requests | Use deterministic hash of `flagKey:userId` |
| Trusted config shape | Invalid rollout values behave strangely | Validate rollout range at the boundary |
| Hardcoded flag map | Hard to test or reuse | Pass config into `isEnabled` |
| No tests | Regression risk | Add unit tests for stability and fallback |
| Field named `rollout` | Ambiguous (percent? ratio? bucket?) | Rename to `rolloutPercentage` |

## Required Fixes

- Replace random rollout with deterministic bucket assignment.
- Validate rollout percentage (`0..100`, finite).
- Make config an input to `isEnabled` instead of a module-level singleton.
- Rename `rollout` → `rolloutPercentage`.
- Add tests for stability, distribution, and fallback behavior.

## Suggested Tests

- Same user gets the same result for the same flag.
- Different users distribute across rollout buckets.
- Missing flag returns `false`.
- Disabled flag returns `false` even with `rolloutPercentage: 100`.
- Invalid rollout config throws.

## Sober Rewrite

See [`index.ts`](./index.ts) for the cleaned implementation and
[`index.test.ts`](./index.test.ts) for the tests.

## Ship Readiness

- Prototype: yes
- Production-ready: no
- Needs tests: tests added; CI not wired
- Useful as README demo: yes
- Needs human review before real SDK use: yes
