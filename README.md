# ai-hangover

> Generate without shame. Review with regret. Ship only after the hangover.

`ai-hangover` is not an agent framework. It is a tiny pair of installable AI
skills:

- 🍺 [`drunk-mode`](skills/drunk-mode/SKILL.md) for playful creative chaos —
  bold first-pass output, prototypes, naming sprees, and visible assumptions.
- 🧊 [`sober-mode`](skills/sober-mode/SKILL.md) for clear-headed cleanup —
  risk analysis, naming review, suggested tests, and a sober rewrite.

Drunk Mode writes [`SHAME_LOG.md`](skills/drunk-mode/templates/SHAME_LOG.md).
Sober Mode reads it and produces a review (chat by default; can write
[`SOBER_REVIEW.md`](skills/sober-mode/templates/SOBER_REVIEW.md) on request).

Both skills are **opt-in only**. They do not activate implicitly.

## Install

Pick the install guide for your runtime:

- [Claude Code install guide](install/claude-code.md)
- [Codex install guide](install/codex.md)

Each guide is a five-minute walkthrough: place the skill directories, opt in
with a trigger phrase, optionally wire the matching adapter snippet
([`adapters/CLAUDE.md.example`](adapters/CLAUDE.md.example) or
[`adapters/AGENTS.md.example`](adapters/AGENTS.md.example)), and verify with
a one-line prompt.

## How it works

The full behavioral design lives in
[`ai-hangover-design.md`](ai-hangover-design.md). Short version:

1. The user names a mode (`/drunk-mode`, `Drunk Mode`, `/sober-mode`,
   `Sober Mode`, etc.). Nothing happens until they do.
2. Drunk Mode writes bold first-pass output and logs the questionable
   decisions in `SHAME_LOG.md` whenever the work is meaningful (coding,
   architecture, product design, important naming, tradeoffs).
3. Sober Mode reads `SHAME_LOG.md`, reconstructs the risk map, separates
   surviving ideas from embarrassing ones, and proposes the cleanup.

Neither mode overrides safety, testing, review, or verification rules from
any other active workflow.

## A note on the metaphor

`ai-hangover` uses drinking as a metaphor for low-inhibition creativity,
overconfident decision-making, and the morning-after cleanup that follows.
It is not medical advice, it does not encourage real-world alcohol use, and
it should not be read as endorsing intoxication as a virtue. The metaphor
exists to make the boundary between Drunk Mode's permission-to-be-messy and
Sober Mode's required-review-pass legible — the metaphor is a tool, not a
recommendation. Use responsibly.

## Future runtimes

Cursor, OpenCode, and Gemini CLI are not yet supported in v1 — there is no
install guide for them. The skill bodies are runtime-agnostic, so installing
by analogy from the Claude Code or Codex guides usually works; native guides
will land in a later release.

## v2 / later

The following are intentionally out of scope for v1:

- A third skill, `hangover-cycle`, that orchestrates Drunk → Sober as a
  single guided cycle.
- An `examples/` directory with worked coding / product / writing case
  studies.

Both are tracked for a follow-up release.
