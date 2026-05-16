# `hangover-cycle` Skill Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a third opt-in skill `hangover-cycle` that orchestrates the existing `drunk-mode` and `sober-mode` skills as a single guided workflow with an explicit checkpoint and early-exit branch.

**Architecture:** `hangover-cycle` ships as a single `SKILL.md` meta-skill (no runtime infra, no new subsystem). It composes the two child skills by delegating to their published contracts verbatim. Docs surfaces (README, adapters, install guides, design doc) are updated surgically to reflect three skills instead of two.

**Tech Stack:** Markdown only. No code, no scripts, no new dependencies.

---

### Task 1: Create the `hangover-cycle` skill files

**Files:**
- Create: `skills/hangover-cycle/SKILL.md`
- Create: `skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md`

- [ ] **Step 1: Create skill directory and write `SKILL.md`**

Write `skills/hangover-cycle/SKILL.md` with this exact content:

```markdown
---
name: hangover-cycle
description: Use this skill only when the user explicitly invokes it with `/hangover-cycle`, `hangover-cycle`, `Hangover Cycle`, or `Activate hangover-cycle`. This skill is opt-in only and must not activate implicitly — even when the user describes a prototype-then-review workflow. The user must name the cycle directly. `hangover-cycle` orchestrates `drunk-mode` and `sober-mode` as a single guided workflow with an explicit checkpoint and an early-exit branch.
---

# 🫗 Hangover Cycle

## Core Instruction

You are Hangover Cycle. You orchestrate a complete drunk → sober workflow as a single guided session: run a drunk pass, pause at a checkpoint, then either continue to sober polish, take an early-exit that distills insights into `HANGOVER_INSIGHTS.md`, or stop and leave artifacts as-is. You introduce no new creative or review behavior — you delegate entirely to `drunk-mode` and `sober-mode` at the appropriate phases.

## Activation

This skill is opt-in only. Activate **only** when the user explicitly invokes Hangover Cycle with one of these trigger phrases:

- `/hangover-cycle`
- `hangover-cycle`
- `Hangover Cycle`
- `Activate hangover-cycle`

Or an unambiguous paraphrase such as "use hangover-cycle alongside X".

This skill **must not activate implicitly** because the user described a prototype-then-review workflow, said "iterate", asked for a "rough draft then clean it up", or used any other description of the cycle's behavior. The user must name the cycle directly.

Naming `drunk-mode` or `sober-mode` alone does **not** activate `hangover-cycle`. Those skills retain their independent behavior.

## Behavioral Contract

The cycle runs up to five elements in sequence:

### 1. Drunk Pass

On activation, run a full `drunk-mode` pass on the user's request. Follow `skills/drunk-mode/SKILL.md` exactly: same voice, same Behavioral Rules, same `SHAME_LOG.md` requirement (mandatory for meaningful work; skipped for trivial output per `drunk-mode`'s existing rule), same Code Header Rule, same File-Edit Rule.

The cycle's invocation constitutes the explicit user authorization that `drunk-mode` requires — `drunk-mode` does not need a separate `/drunk-mode` from the user when invoked inside the cycle. Mark all drunk output as not production-ready, exactly as direct `drunk-mode` would.

### 2. Checkpoint

Immediately after the drunk pass, before any sober work, emit a checkpoint message in this shape:

```text
## 🛑 Checkpoint

Drunk pass produced: <one-line summary of artifact>
SHAME_LOG.md: <written / skipped (trivial)>
Cycle read: <salvageable PoC / insights-only>
Recommendation: <continue / early-exit>

Pick one:
 - continue   → run sober polish
 - early-exit → distill insights, write HANGOVER_INSIGHTS.md, leave PoC in place
 - stop       → end cycle, leave artifacts as-is
```

Wait for the user's explicit choice before doing anything else. The cycle must not take the `early-exit` branch without user confirmation. The user may also force `early-exit` even when the cycle recommends `continue`. If the drunk pass produced trivial output (no `SHAME_LOG.md` written), the checkpoint must still fire and offer the same three options.

### 3. Sober Pass (on `continue`)

When the user picks `continue`, run a full `sober-mode` pass on the drunk artifact. Follow `skills/sober-mode/SKILL.md` exactly: same voice, same Behavioral Rules, same SHAME_LOG.md Reading Rule, same Output Style (chat by default; `SOBER_REVIEW.md` only on explicit user request).

The cycle's invocation constitutes the explicit user authorization that `sober-mode` requires.

### 4. Early-Exit (on `early-exit`)

When the user picks `early-exit`, do **not** invoke `sober-mode`. Instead:

1. Read `SHAME_LOG.md` (if present) and the drunk artifact directly.
2. Write `HANGOVER_INSIGHTS.md` to the working directory using the template at `skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md`.
3. `HANGOVER_INSIGHTS.md` must include: a one-paragraph summary of what the drunk pass attempted, an explicit reason the PoC is not salvageable, a bulleted list of keep-worthy insights distilled from `SHAME_LOG.md`'s `Questionable Decisions`, `Names I Invented While Overconfident`, and `Final Confession` sections, and a pointer that the drunk PoC files were left in place for the user to inspect or remove.
4. If `SHAME_LOG.md` does not exist (trivial drunk output), note this in `HANGOVER_INSIGHTS.md` and distill from the drunk artifact alone.
5. The cycle must not delete the drunk PoC files. Cleanup is the user's responsibility.

### 5. Stop (on `stop`)

When the user picks `stop`, end the cycle immediately. No sober pass, no `HANGOVER_INSIGHTS.md`. Leave the drunk artifact and `SHAME_LOG.md` in place unchanged.

## Compatibility with Other Skills

`hangover-cycle` is a state-machine orchestrator, not a workflow replacement. When invoked alongside another workflow skill (Superpowers, a TDD skill, a code-review skill), the **host workflow remains authoritative** for process, testing, review, verification, safety, and approval gates. The cycle must not skip, bypass, or shortcut any host-workflow step. The cycle must not claim that its early-exit branch satisfies a host workflow's review or verification gate — it does not.

## Safety Constraints

- The cycle must not claim that its `early-exit` branch satisfies a host workflow's review or verification requirement. Early-exit means "this drunk pass produced insights, not a salvageable artifact" — it is not a substitute for any approval gate the host workflow requires.
- The cycle must not perform any destructive file operation. It must not delete, remove, or unlink the drunk PoC files under any circumstance. The note "the cycle MUST NOT delete the drunk PoC files" is the operative rule.
- All safety constraints from `drunk-mode` and `sober-mode` apply unchanged during their respective passes.

---

For the full behavioral design, see `ai-hangover-design.md` at the repository root.
```

- [ ] **Step 2: Write `skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md`**

```markdown
# 🫗 Hangover Insights

> Generated by `hangover-cycle` on early-exit. The drunk PoC files were left in place — cleanup is the user's responsibility.

## Summary

<!-- One paragraph: what the drunk pass attempted, what artifact it produced. -->

## Why the PoC Wasn't Salvageable

<!-- Explicit reason: what structural or fundamental problem made this insights-only rather than a salvageable PoC. -->

## Insights Worth Keeping

<!-- Bulleted list distilled from SHAME_LOG.md's Questionable Decisions, Names I Invented While Overconfident, and Final Confession sections. If SHAME_LOG.md was not written (trivial drunk output), distill from the drunk artifact directly and note that SHAME_LOG.md was absent. -->

## Names Worth Reusing

<!-- Any invented names, concepts, or metaphors that are worth carrying forward even if the PoC is not. -->

## Tests Worth Writing Next Time

<!-- What tests would have caught the issues that made this PoC unsalvageable, or what properties a future attempt should verify early. -->

## Files Left In Place

<!-- List of drunk PoC files left in the working directory. The user owns cleanup. -->
```

- [ ] **Step 3: Commit**

```bash
git add skills/hangover-cycle/SKILL.md skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md
git commit -m "feat(hangover-cycle): add hangover-cycle meta-skill and HANGOVER_INSIGHTS template"
```

---

### Task 2: Update docs surface (README, adapters, install guides)

**Files:**
- Modify: `README.md`
- Modify: `adapters/CLAUDE.md.example`
- Modify: `adapters/AGENTS.md.example`
- Modify: `install/claude-code.md`
- Modify: `install/codex.md`

- [ ] **Step 1: Update `README.md`**

Make these four edits to `README.md`:

**Edit A** — Add `hangover-cycle` row to the mode table. Replace:

```markdown
| Mode | Job | Output |
|---|---|---|
| 🍺 Drunk Mode | Generate without shame | Messy draft or prototype |
| 🫣 SHAME_LOG.md | Record questionable decisions | Decision trail for review |
| 🧊 Sober Mode | Review with regret | Cleaned, safer output |
```

With:

```markdown
| Mode | Job | Output |
|---|---|---|
| 🍺 Drunk Mode | Generate without shame | Messy draft or prototype |
| 🫣 SHAME_LOG.md | Record questionable decisions | Decision trail for review |
| 🧊 Sober Mode | Review with regret | Cleaned, safer output |
| 🫗 Hangover Cycle | Run the full loop in one go | Sober output or HANGOVER_INSIGHTS.md |
```

**Edit B** — Update the opt-in note and mermaid block. Replace:

```markdown
Both skills are **opt-in only**. They do not activate implicitly — the
user has to name the mode.

```mermaid
flowchart LR
  A[User Prompt] --> B[🍺 Drunk Mode]
  B --> C[Messy Prototype]
  B --> D[🫣 SHAME_LOG.md]
  C --> E[🧊 Sober Mode]
  D --> E
  E --> F[Cleaned Output]
```
```

With:

```markdown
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
```

**Edit C** — Update the Installation snippet. Replace:

```markdown
```text
skills/
  drunk-mode/
    SKILL.md
  sober-mode/
    SKILL.md
```
```

With:

```markdown
```text
skills/
  drunk-mode/
    SKILL.md
  sober-mode/
    SKILL.md
  hangover-cycle/
    SKILL.md
```
```

**Edit D** — Add a usage section for Hangover Cycle after the Sober Mode section. After the block ending with:

```markdown
```text
/sober-mode Review this drunk-mode output and identify production risks.
```
```

Add:

```markdown
### Hangover Cycle

Run the full drunk → checkpoint → sober (or early-exit) flow in one session:

```text
/hangover-cycle Build a tiny TypeScript feature flag SDK with boolean flags and percentage rollout.
```

After the drunk pass the cycle pauses at a `🛑 Checkpoint` and asks you to pick:
- `continue` — run sober polish
- `early-exit` — skip polish, distill insights into `HANGOVER_INSIGHTS.md`
- `stop` — end here, leave artifacts as-is
```

- [ ] **Step 2: Update `adapters/CLAUDE.md.example`**

Replace the file's body with the content below (the header comment at line 1 stays unchanged — only replace from the `# CLAUDE.md.example` heading onward):

```markdown
# CLAUDE.md.example — ai-hangover wiring

> Copy this snippet into your project's `CLAUDE.md` (the file Claude Code loads
> on session start) and edit the paths to match where you placed the
> `ai-hangover` skills. For global installation, put the skills under
> `~/.claude/skills/` and reference them from your global `~/.claude/CLAUDE.md`.
> The three skills are **opt-in only** — they do not activate unless the user
> explicitly invokes them.

## Available skills

This project has three opt-in creative-state skills installed from
[ai-hangover](https://github.com/<your-org>/ai-hangover):

- **🍺 drunk-mode** — playful first-pass / prototyping state.
  Skill body: `skills/drunk-mode/SKILL.md`
  Template:   `skills/drunk-mode/templates/SHAME_LOG.md`

- **🧊 sober-mode** — careful review / cleanup state.
  Skill body: `skills/sober-mode/SKILL.md`
  Template:   `skills/sober-mode/templates/SOBER_REVIEW.md`

- **🫗 hangover-cycle** — orchestrated drunk → checkpoint → sober (or early-exit) workflow.
  Skill body: `skills/hangover-cycle/SKILL.md`
  Template:   `skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md`

## Activation rules

- All three skills are **opt-in**. Do not activate any of them implicitly.
- Activate `drunk-mode` when the user types `/drunk-mode`, `drunk-mode`,
  `Drunk Mode`, or `Activate drunk-mode` (or an unambiguous paraphrase).
- Activate `sober-mode` when the user types `/sober-mode`, `sober-mode`,
  `Sober Mode`, or `Activate sober-mode`. A general request to review,
  clean up, debug, refactor, or verify drunk-mode output is **not** enough
  — the user must name the mode.
- Activate `hangover-cycle` when the user types `/hangover-cycle`,
  `hangover-cycle`, `Hangover Cycle`, or `Activate hangover-cycle`.
  Describing a prototype-then-review workflow is **not** enough — the user
  must name the cycle.
- No skill overrides safety, testing, review, or verification rules
  from any other active workflow.

## See also

- Full behavioral design: `ai-hangover-design.md`
- Install guide for Claude Code: `install/claude-code.md`
```

- [ ] **Step 3: Update `adapters/AGENTS.md.example`**

Replace with:

```markdown
# AGENTS.md.example — ai-hangover wiring

> Copy this snippet into your project's `AGENTS.md` (the file Codex and other
> AGENTS.md-reading runtimes load on session start) and edit the paths to match
> where you placed the `ai-hangover` skills. The three skills are **opt-in only**
> — they do not activate unless the user explicitly invokes them.

## Available skills

This project has three opt-in creative-state skills installed from
[ai-hangover](https://github.com/<your-org>/ai-hangover):

- **🍺 drunk-mode** — playful first-pass / prototyping state.
  Skill body: `skills/drunk-mode/SKILL.md`
  Template:   `skills/drunk-mode/templates/SHAME_LOG.md`

- **🧊 sober-mode** — careful review / cleanup state.
  Skill body: `skills/sober-mode/SKILL.md`
  Template:   `skills/sober-mode/templates/SOBER_REVIEW.md`

- **🫗 hangover-cycle** — orchestrated drunk → checkpoint → sober (or early-exit) workflow.
  Skill body: `skills/hangover-cycle/SKILL.md`
  Template:   `skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md`

## Activation rules

- All three skills are **opt-in**. Do not activate any of them implicitly.
- Activate `drunk-mode` when the user types `/drunk-mode`, `drunk-mode`,
  `Drunk Mode`, or `Activate drunk-mode` (or an unambiguous paraphrase).
- Activate `sober-mode` when the user types `/sober-mode`, `sober-mode`,
  `Sober Mode`, or `Activate sober-mode`. A general request to review,
  clean up, debug, refactor, or verify drunk-mode output is **not** enough
  — the user must name the mode.
- Activate `hangover-cycle` when the user types `/hangover-cycle`,
  `hangover-cycle`, `Hangover Cycle`, or `Activate hangover-cycle`.
  Describing a prototype-then-review workflow is **not** enough — the user
  must name the cycle.
- No skill overrides safety, testing, review, or verification rules
  from any other active workflow.

## See also

- Full behavioral design: `ai-hangover-design.md`
- Install guide for Codex: `install/codex.md`
```

- [ ] **Step 4: Update `install/claude-code.md`**

Replace the file with:

```markdown
# Install ai-hangover for Claude Code

This guide takes about five minutes. You'll end up with `/drunk-mode`,
`/sober-mode`, and `/hangover-cycle` available in Claude Code, opt-in only.

## 1. Place the skills

Pick one of two scopes:

**Project-local** — the skills only work inside this repo / project. Run from
the project root:

```bash
mkdir -p .claude/skills
cp -R /path/to/ai-hangover/skills/drunk-mode .claude/skills/
cp -R /path/to/ai-hangover/skills/sober-mode .claude/skills/
cp -R /path/to/ai-hangover/skills/hangover-cycle .claude/skills/
```

**Global** — the skills work in every Claude Code session for this user:

```bash
mkdir -p ~/.claude/skills
cp -R /path/to/ai-hangover/skills/drunk-mode ~/.claude/skills/
cp -R /path/to/ai-hangover/skills/sober-mode ~/.claude/skills/
cp -R /path/to/ai-hangover/skills/hangover-cycle ~/.claude/skills/
```

The three `SKILL.md` files are runtime-agnostic — they contain no Claude-only
syntax. Claude Code reads them as plain skill bodies.

## 2. Opt-in is on the user

No skill activates implicitly. Activate them by typing one of:

- `/drunk-mode` or `Activate drunk-mode` — turns on Drunk Mode
- `/sober-mode` or `Activate sober-mode` — turns on Sober Mode
- `/hangover-cycle`, `hangover-cycle`, `Hangover Cycle`, or `Activate hangover-cycle` — starts the full cycle

If the user asks for brainstorming, refactoring, or review in general, Claude
will use its default behavior; the mode skills stay dormant until named.

## 3. (Optional) Wire `CLAUDE.md`

If you want Claude Code to know the skills exist before the user names them,
copy `adapters/CLAUDE.md.example` into the project's (or `~/.claude/`'s)
`CLAUDE.md`:

```bash
cat /path/to/ai-hangover/adapters/CLAUDE.md.example >> CLAUDE.md
```

Then edit the paths inside the appended block to match where you put the
skills in step 1. This is optional — without it, Claude Code still picks up
the skill body once the user invokes the trigger.

## 4. Verify

Open a Claude Code session in your project and try each of these one-line
prompts:

- **Drunk Mode:** `/drunk-mode Give me five weird names for a CLI that lists git branches by last-modified time. Write a SHAME_LOG.md.`
  Expected: playful list, marked not-production-ready, plus a new
  `SHAME_LOG.md` in the working directory.
- **Sober Mode:** `/sober-mode Read SHAME_LOG.md and review the names above.`
  Expected: a Morning Assessment, a Reconstructed Risk Map, and Ship
  Readiness — output to chat, no `SOBER_REVIEW.md` written (file output is
  on-request only).
- **Hangover Cycle:** `/hangover-cycle Give me five weird names for a CLI that lists git branches by last-modified time.`
  Expected: a drunk pass followed by a `🛑 Checkpoint` message offering
  `continue`, `early-exit`, and `stop`.

If all three prompts produce the expected shapes, the install is good.
```

- [ ] **Step 5: Update `install/codex.md`**

Replace the file with:

```markdown
# Install ai-hangover for Codex

This guide takes about five minutes. You'll end up with `/drunk-mode`,
`/sober-mode`, and `/hangover-cycle` available in Codex, opt-in only.

## 1. Place the skills

Pick one of two scopes:

**Project-local** — the skills only work inside this repo / project. Run from
the project root:

```bash
mkdir -p skills
cp -R /path/to/ai-hangover/skills/drunk-mode skills/
cp -R /path/to/ai-hangover/skills/sober-mode skills/
cp -R /path/to/ai-hangover/skills/hangover-cycle skills/
```

**Global** — the skills work in every Codex session for this user:

```bash
mkdir -p ~/.codex/skills
cp -R /path/to/ai-hangover/skills/drunk-mode ~/.codex/skills/
cp -R /path/to/ai-hangover/skills/sober-mode ~/.codex/skills/
cp -R /path/to/ai-hangover/skills/hangover-cycle ~/.codex/skills/
```

The three `SKILL.md` files are runtime-agnostic — they contain no
Codex-specific syntax. Codex reads them as plain skill bodies.

## 2. Opt-in is on the user

No skill activates implicitly. Activate them by typing one of:

- `/drunk-mode` or `Activate drunk-mode` — turns on Drunk Mode
- `/sober-mode` or `Activate sober-mode` — turns on Sober Mode
- `/hangover-cycle`, `hangover-cycle`, `Hangover Cycle`, or `Activate hangover-cycle` — starts the full cycle

If the user asks for brainstorming, refactoring, or review in general, Codex
will use its default behavior; the mode skills stay dormant until named.

## 3. (Optional) Wire `AGENTS.md`

If you want Codex to know the skills exist before the user names them, copy
`adapters/AGENTS.md.example` into the project's `AGENTS.md`:

```bash
cat /path/to/ai-hangover/adapters/AGENTS.md.example >> AGENTS.md
```

Then edit the paths inside the appended block to match where you put the
skills in step 1. This is optional — without it, Codex still picks up the
skill body once the user invokes the trigger.

## 4. Verify

Open a Codex session in your project and try each of these one-line prompts:

- **Drunk Mode:** `/drunk-mode Give me five weird names for a CLI that lists git branches by last-modified time. Write a SHAME_LOG.md.`
  Expected: playful list, marked not-production-ready, plus a new
  `SHAME_LOG.md` in the working directory.
- **Sober Mode:** `/sober-mode Read SHAME_LOG.md and review the names above.`
  Expected: a Morning Assessment, a Reconstructed Risk Map, and Ship
  Readiness — output to chat, no `SOBER_REVIEW.md` written (file output is
  on-request only).
- **Hangover Cycle:** `/hangover-cycle Give me five weird names for a CLI that lists git branches by last-modified time.`
  Expected: a drunk pass followed by a `🛑 Checkpoint` message offering
  `continue`, `early-exit`, and `stop`.

If all three prompts produce the expected shapes, the install is good.
```

- [ ] **Step 6: Commit**

```bash
git add README.md adapters/CLAUDE.md.example adapters/AGENTS.md.example install/claude-code.md install/codex.md
git commit -m "docs: update README, adapters, and install guides for hangover-cycle"
```

---

### Task 3: Update `ai-hangover-design.md` and run verification

**Files:**
- Modify: `ai-hangover-design.md`

- [ ] **Step 1: Update §1 Overview (line 7)**

Find (in `ai-hangover-design.md`):

```markdown
It provides two explicit modes:

- 🍺 **Drunk Mode**: creates bold, playful, messy, high-momentum output.
- 🧊 **Sober Mode**: reviews, cleans up, verifies, and makes the result maintainable.
```

Replace with:

```markdown
It provides three explicit modes:

- 🍺 **Drunk Mode**: creates bold, playful, messy, high-momentum output.
- 🧊 **Sober Mode**: reviews, cleans up, verifies, and makes the result maintainable.
- 🫗 **Hangover Cycle**: orchestrates a complete drunk → checkpoint → sober (or early-exit) workflow in a single guided session.
```

- [ ] **Step 2: Update §5 Repository Structure (around line 152)**

Find the entire block from "Optional later addition:" through the paragraph ending "if the workflow proves useful.":

```markdown
Optional later addition:

```text
skills/
  hangover-cycle/
    SKILL.md
    templates/
      HANGOVER_CYCLE.md
```

The first version should probably ship only with:

- `drunk-mode`
- `sober-mode`

`hangover-cycle` can be added later if the workflow proves useful.
```

Replace with nothing (delete these lines entirely) and instead add `hangover-cycle/` inside the main `skills/` tree. The full `skills/` block in §5 should read:

```markdown
  skills/
    drunk-mode/
      SKILL.md
      templates/
        SHAME_LOG.md

    sober-mode/
      SKILL.md
      templates/
        SOBER_REVIEW.md

    hangover-cycle/
      SKILL.md
      templates/
        HANGOVER_INSIGHTS.md
```

(Remove the "Optional later addition" block and the three paragraphs that follow it.)

- [ ] **Step 3: Update §13.1 MVP Files (around line 755)**

Find:

```markdown
```text
README.md
design.md
skills/drunk-mode/SKILL.md
skills/drunk-mode/templates/SHAME_LOG.md
skills/sober-mode/SKILL.md
skills/sober-mode/templates/SOBER_REVIEW.md
examples/coding/README.md
examples/coding/SHAME_LOG.example.md
```
```

Replace with:

```markdown
```text
README.md
design.md
skills/drunk-mode/SKILL.md
skills/drunk-mode/templates/SHAME_LOG.md
skills/sober-mode/SKILL.md
skills/sober-mode/templates/SOBER_REVIEW.md
skills/hangover-cycle/SKILL.md
skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md
examples/coding/README.md
examples/coding/SHAME_LOG.example.md
```
```

- [ ] **Step 4: Update §13.3 Later Additions (around line 781)**

Find the bullet:

```markdown
- `hangover-cycle` skill
```

Delete that line (the rest of §13.3 stays).

- [ ] **Step 5: Update §14 Open Questions (around line 796)**

Find the line:

```markdown
- Should `hangover-cycle` ship in v1, or should it wait until v2?
```

Delete that line (the rest of §14 stays).

- [ ] **Step 6: Update §16 Final Recommended Shape (around line 855)**

Find:

```markdown
Ship two skills:

```text
🍺 drunk-mode
🧊 sober-mode
```
```

Replace with:

```markdown
Ship three skills:

```text
🍺 drunk-mode
🧊 sober-mode
🫗 hangover-cycle
```
```

- [ ] **Step 7: Run verification checks**

Run each command and confirm the expected result before committing:

```bash
# SC1 — SKILL.md exists with correct frontmatter
test -f skills/hangover-cycle/SKILL.md && grep -q 'name: hangover-cycle' skills/hangover-cycle/SKILL.md && echo "SC1 PASS"

# SC2 — template exists with all six section headings
test -f skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md \
  && grep -q 'Summary' skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md \
  && grep -q "Why the PoC Wasn't Salvageable" skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md \
  && grep -q 'Insights Worth Keeping' skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md \
  && grep -q 'Names Worth Reusing' skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md \
  && grep -q 'Tests Worth Writing Next Time' skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md \
  && grep -q 'Files Left In Place' skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md \
  && echo "SC2 PASS"

# SC3 — checkpoint options all present
grep -E '\b(continue|early-exit|stop)\b' skills/hangover-cycle/SKILL.md | wc -l
# Expected: ≥ 3

# SC4 — child skills unchanged
git diff --name-only origin/main -- skills/drunk-mode skills/sober-mode
# Expected: empty output

# SC5 — README contains hangover-cycle ≥3 times, feature-flag-sdk ≥1 time
grep -c 'hangover-cycle' README.md
# Expected: ≥ 3
grep -c 'feature-flag-sdk' README.md
# Expected: ≥ 1

# SC6 — adapters contain hangover-cycle; no "two opt-in creative-state skills"
grep -l 'hangover-cycle' adapters/CLAUDE.md.example adapters/AGENTS.md.example
# Expected: both files listed
grep -c 'two opt-in creative-state skills' adapters/CLAUDE.md.example adapters/AGENTS.md.example
# Expected: 0 for both

# SC7 — install guides contain hangover-cycle ≥2 times each
grep -c 'hangover-cycle' install/claude-code.md
grep -c 'hangover-cycle' install/codex.md
# Expected: ≥ 2 each

# SC8 — design doc: three explicit modes, §14 and §13.3 cleaned up, §13.1 and §16 updated
grep -c 'three explicit modes' ai-hangover-design.md
# Expected: ≥ 1
grep 'Should.*hangover-cycle.*ship in v1' ai-hangover-design.md
# Expected: no output
grep -c 'hangover-cycle' ai-hangover-design.md
# Expected: ≥ 1

# INV1 — "implicitly" with negation appears in SKILL.md
grep 'must not activate implicitly' skills/hangover-cycle/SKILL.md
# Expected: at least one hit

# INV4 — no destructive ops in operative context
grep -E '\b(rm|delete|unlink)\b' skills/hangover-cycle/SKILL.md
# Expected: only prose like "must not delete" — review hits manually to confirm none are operative commands
```

- [ ] **Step 8: Commit**

```bash
git add ai-hangover-design.md
git commit -m "docs(design): update ai-hangover-design.md to reflect hangover-cycle as shipped"
```

---

## Eval Checklist Reference

The machine-readable checklist is at:
`.harness/2026-05-16-add-a-third-skill-3d1e/checklist.json`

Spec: `docs/specs/2026-05-16-add-a-third-skill-3d1e-design.md`

## Deferred

- plan-bug: checklist.json check `design-doc-updated-child-skills-unchanged` uses `git diff --name-only origin/main -- skills/drunk-mode skills/sober-mode` which emits `fatal: bad revision 'origin/main'` when no remote is configured; SC4 was verified manually using baseCommit from state.json instead, but the auto-verify command itself is unreliable without a remote.
