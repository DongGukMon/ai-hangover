# ai-hangover

Opt-in AI skills for making questionable decisions and regretting them
responsibly.

```text
/drunk-mode   → create the mess
SHAME_LOG.md  → document the shame
/sober-mode   → clean it up
```

| Mode | Job | Output |
|---|---|---|
| 🍺 Drunk Mode | Generate without shame | Messy draft or prototype |
| 🫣 SHAME_LOG.md | Record questionable decisions | Decision trail for review |
| 🧊 Sober Mode | Review with regret | Cleaned, safer output |
| 🫗 Hangover Cycle | Run the full loop in one go | Sober output or HANGOVER_INSIGHTS.md |

All three skills are **opt-in only**. They do not activate implicitly — the
user has to name the mode.

```mermaid
flowchart LR
  A[User Prompt] --> B[🍺 Drunk Mode]
  B --> C[Messy Prototype]
  B --> D[🫣 SHAME_LOG.md]
  C --> E[🧊 Sober Mode]
  D --> E
  E --> F[Cleaned Output]
  A --> G[🫗 Hangover Cycle]
  G --> B
  G --> H[🛑 Checkpoint]
  H --> E
  H --> I[🫗 HANGOVER_INSIGHTS.md]
```

Sober Mode does not only review the output. It reviews the decision trail.

## Quick Demo: Feature Flag SDK

Same request. Two modes. One hangover.

```text
/drunk-mode Build a tiny TypeScript feature flag SDK with boolean flags
and percentage rollout.
```

Drunk Mode produced a working-looking prototype. It also left behind a
confession:

```text
SHAME_LOG.md
```

Then we ran:

```text
/sober-mode Read SHAME_LOG.md and clean this up.
```

Full worked example:
[`examples/feature-flag-sdk`](./examples/feature-flag-sdk).

## Before / Shame / After

### 🍺 Drunk Mode

```ts
export function isEnabled(flagKey: string, userId: string): boolean {
  const flag = flags[flagKey];

  if (!flag) return false;
  if (!flag.enabled) return false;

  // close enough, ship it
  if (typeof flag.rollout === "number") {
    return Math.random() * 100 < flag.rollout;
  }

  return true;
}
```

### 🫣 SHAME_LOG.md

```md
### Decision: Used Math.random() for percentage rollout

**Why I pushed forward**
Because it was one line and I was feeling powerful.

**What I ignored**
- The same user may get different results on every request.
- Rollout needs deterministic behavior.
- Tests will be flaky.

**Sober Mode should check**
Replace with deterministic hashing based on flag key and user ID.

**Shame level**
9/10
```

### 🧊 Sober Mode

```ts
export function isEnabled(
  flags: FlagConfigMap,
  flagKey: string,
  userId: string,
): boolean {
  const flag = flags[flagKey];

  if (!flag?.enabled) return false;
  if (flag.rolloutPercentage === undefined) return true;

  assertValidRollout(flag.rolloutPercentage);
  const bucket = getDeterministicBucket(`${flagKey}:${userId}`);
  return bucket < flag.rolloutPercentage;
}
```

## What Changed After the Hangover

| Area | 🍺 Drunk Mode | 🫣 Confession | 🧊 Sober Mode |
|---|---|---|---|
| Rollout | `Math.random()` | "Consistency is tomorrow's problem." | Deterministic hash bucket |
| Config | Plain object | "Schema validation sounded boring." | Validated, explicit shape |
| Missing flags | Return `false` | "Probably fine?" | Documented fallback |
| Tests | None | "Future me loves tests." | Unit tests added |
| API design | One function | "Minimalism or laziness?" | Small typed boundary |
| Readiness | Prototype | Shame level: 9/10 | Safer, still reviewable |

## Installation

Copy the skills into your agent skills directory.

```text
skills/
  drunk-mode/
    SKILL.md
  sober-mode/
    SKILL.md
  hangover-cycle/
    SKILL.md
```

This project is designed to be compatible with Agent Skills-style
runtimes. Pick the install guide for your runtime:

- [Claude Code install guide](./install/claude-code.md)
- [Codex install guide](./install/codex.md)

Each guide is a five-minute walkthrough: place the skill directories,
opt in with a trigger phrase, optionally wire the matching adapter
snippet ([`adapters/CLAUDE.md.example`](./adapters/CLAUDE.md.example) or
[`adapters/AGENTS.md.example`](./adapters/AGENTS.md.example)), and
verify with a one-line prompt.

## Usage

These skills are opt-in. They should not activate unless you explicitly
ask for them.

### Drunk Mode

```text
/drunk-mode Brainstorm 20 weird names for this internal CLI.
```

```text
/drunk-mode Prototype this feature quickly and leave a SHAME_LOG.md.
```

### Sober Mode

```text
/sober-mode Read SHAME_LOG.md and clean up the prototype.
```

```text
/sober-mode Review this drunk-mode output and identify production risks.
```

### Hangover Cycle

Run the full drunk → checkpoint → sober (or early-exit) flow in one session:

```text
/hangover-cycle Build a tiny TypeScript feature flag SDK with boolean flags and percentage rollout.
```

After the drunk pass the cycle pauses at a `🛑 Checkpoint` and asks you to pick:
- `continue` — run sober polish
- `early-exit` — skip polish, distill insights into `HANGOVER_INSIGHTS.md`
- `stop` — end here, leave artifacts as-is

## Compatibility with Other Workflows

Drunk Mode is a state layer, not a workflow replacement. It can be used
alongside workflow skills such as Superpowers:

```text
/using-superpowers Implement notification settings with drunk-mode enabled.
```

Expected behavior:

- Superpowers controls the workflow.
- Drunk Mode controls the creative state.
- Drunk Mode writes `SHAME_LOG.md`.
- Drunk Mode must not bypass testing, review, verification, or approval
  steps.

```text
Drunk Mode may be drunk, but it still has to follow the workflow.
```

The full behavioral design lives in
[`ai-hangover-design.md`](./ai-hangover-design.md).

## Safety Note

This project uses drunkenness as a metaphor for low-inhibition creative
work. Drunk Mode is not for final production judgment,
security-sensitive changes, destructive operations, legal text,
financial logic, or anything that needs careful verification.

Use Drunk Mode to make the mess.
Use Sober Mode before trusting it.

## Examples

| Example | Shows |
|---|---|
| [Feature Flag SDK](./examples/feature-flag-sdk) | Drunk prototype → shame log → sober cleanup |

## Future runtimes

Cursor, OpenCode, and Gemini CLI are not yet supported in v1 — there is
no install guide for them. The skill bodies are runtime-agnostic, so
installing by analogy from the Claude Code or Codex guides usually
works; native guides will land in a later release.
