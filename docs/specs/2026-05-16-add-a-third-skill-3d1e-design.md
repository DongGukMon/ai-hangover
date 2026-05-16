# Spec — `hangover-cycle` Skill

Related task: `/Users/daniel/Desktop/projects/ai/ai-hangover/.harness/2026-05-16-add-a-third-skill-3d1e/task.md`
Decisions log: `/Users/daniel/Desktop/projects/ai/ai-hangover/.harness/2026-05-16-add-a-third-skill-3d1e/decisions.md`

## Context & Decisions

`ai-hangover` currently ships two opt-in skills: `drunk-mode` (creative-state, writes `SHAME_LOG.md`) and `sober-mode` (review-state, reads `SHAME_LOG.md`). Both activate only when the user explicitly names them. The repo also ships a comparison-first `README.md` (with a feature-flag-sdk demo), two adapter templates (`adapters/CLAUDE.md.example`, `adapters/AGENTS.md.example`), two install guides (`install/claude-code.md`, `install/codex.md`), and a design doc (`ai-hangover-design.md`) whose §1, §13.1, §13.3, §14, and §16 reference the mode set.

This spec adds a third skill, `hangover-cycle`, that composes the existing two skills into a single guided workflow — analogous to obra/superpowers' `using-superpowers` meta-skill, which orchestrates other skills without replacing them. `hangover-cycle` does not introduce new behavior beyond drunk and sober; it adds a state machine that runs `drunk-mode`, pauses at an explicit checkpoint, and then either continues to `sober-mode` (the default polish path) or, on user confirmation, takes an early-exit that distills the keep-worthy insights into a new `HANGOVER_INSIGHTS.md` and leaves the PoC files untouched.

Resolved design decisions (full trade-off context in `decisions.md`):

1. **Cycle is its own opt-in skill.** Activation triggers are `/hangover-cycle`, `hangover-cycle`, `Hangover Cycle`, `Activate hangover-cycle`. No implicit activation. Naming a child mode (`/drunk-mode` or `/sober-mode`) does **not** activate the cycle; the user must name the cycle directly.
2. **Drunk and sober remain unchanged.** `hangover-cycle` composes them; both skills must stay independently usable. The cycle's invocation of a child skill provides the explicit authorization that child requires (delegated trigger).
3. **Early-exit is hybrid: AI proposes, user confirms.** After the drunk pass, the cycle assesses whether the artifact + `SHAME_LOG.md` look like a salvageable PoC or insights-only. If insights-only, the cycle *proposes* the early-exit at the checkpoint; the user must confirm before the cycle takes that branch. The user may also force early-exit explicitly. The cycle never discards work autonomously.
4. **Early-exit deliverable is `HANGOVER_INSIGHTS.md`, PoC left in place.** On confirmed early-exit, the cycle writes `HANGOVER_INSIGHTS.md` in the working directory and does **not** delete the drunk PoC files. Cleanup remains the user's choice.
5. **Early-exit distillation is done by `hangover-cycle` itself, not by `sober-mode`.** Sober-mode stays focused on its polish + risk-map purpose; the cycle reads `SHAME_LOG.md` and the drunk artifact directly to fill the insights template. Early-exit is genuinely an exit, not a redirected sober pass.
6. **Cycle does not override host workflows.** When invoked alongside Superpowers or any other workflow skill, the host workflow remains authoritative for TDD, testing, review, verification, and approval. `hangover-cycle` contributes only the drunk → sober state transitions and the checkpoint.
7. **Cycle ships a template.** `skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md` mirrors the existing pattern (drunk-mode ships `SHAME_LOG.md` template; sober-mode ships `SOBER_REVIEW.md` template).
8. **Design doc mode-list sections in scope:** §1 Overview, §5 Repository Structure, §13.1 MVP Files, §13.3 Later Additions, §14 Open Questions, §16 Final Recommended Shape. These are the sections that currently enumerate the mode set or speculate about a future `hangover-cycle`. All other sections of `ai-hangover-design.md` are out of scope.

## Complexity

Small — one new skill + one new template + surgical updates to README, two adapter examples, two install guides, and five sections of the design doc. No new subsystem; total change ≈ a few hundred LoC.

## Overview

Add a third opt-in skill, `hangover-cycle`, that orchestrates the existing `drunk-mode` and `sober-mode` skills as a single guided workflow:

```
/hangover-cycle <task>
   ↓
🍺 Drunk pass  (drunk-mode runs; SHAME_LOG.md gets written)
   ↓
🛑 Checkpoint  (cycle assesses + asks user: continue to polish, or early-exit?)
   ↓                       ↓
🧊 Sober pass            🫗 Early-exit: write HANGOVER_INSIGHTS.md
(sober-mode runs)           (PoC files left in place)
```

The cycle adds no new creative or review behavior. The drunk pass uses `drunk-mode` exactly as today; the sober pass uses `sober-mode` exactly as today. The cycle's contribution is the state transition machinery, the explicit checkpoint between the two passes, and the early-exit branch.

## Functional Requirements

### FR1 — Activation

- The skill MUST activate only when the user names it explicitly. Recognized triggers: `/hangover-cycle`, `hangover-cycle`, `Hangover Cycle`, `Activate hangover-cycle`, and unambiguous paraphrases such as "use hangover-cycle alongside X".
- The skill MUST NOT activate implicitly because the user asked for "do a quick prototype then clean it up", "iterate", "rough draft and review", or any other description of the cycle's behavior. The user must name the mode.
- Naming `drunk-mode` or `sober-mode` alone MUST NOT activate `hangover-cycle`. Those skills retain their independent behavior.

### FR2 — Drunk pass

- On activation, the cycle MUST run a `drunk-mode` pass on the user's request. The pass MUST follow `skills/drunk-mode/SKILL.md` exactly: same voice, same Behavioral Rules, same `SHAME_LOG.md` requirement (mandatory for meaningful work; skipped for trivial output, per `drunk-mode`'s existing rule), same Code Header Rule, same File-Edit Rule.
- The cycle's invocation MUST constitute the explicit user authorization that `drunk-mode` requires; `drunk-mode` does not need a separate `/drunk-mode` from the user when invoked inside the cycle.
- The drunk pass output MUST be marked not production-ready, exactly as direct `drunk-mode` would.

### FR3 — Checkpoint

- Immediately after the drunk pass, before any sober work, the cycle MUST emit a **checkpoint** message. The checkpoint MUST:
  - briefly summarize what the drunk pass produced (artifact + whether `SHAME_LOG.md` was written),
  - state the cycle's read of the artifact: **salvageable PoC** (recommend polish) or **insights-only** (recommend early-exit),
  - present the user with three explicit options: `continue` (run sober polish), `early-exit` (skip polish, distill insights), or `stop` (end cycle, leave artifacts as-is),
  - wait for the user's choice before doing anything else.
- The cycle MUST NOT take the early-exit branch without user confirmation. The user MAY also force `early-exit` even when the cycle recommends `continue`.
- If the drunk pass produced trivial output (no `SHAME_LOG.md` required per `drunk-mode`'s rule), the checkpoint MUST still fire and offer the same three options.

### FR4 — Sober pass (default branch)

- When the user picks `continue` at the checkpoint, the cycle MUST run a `sober-mode` pass on the drunk artifact. The pass MUST follow `skills/sober-mode/SKILL.md` exactly: same voice, same Behavioral Rules, same SHAME_LOG.md Reading Rule, same Output Style (chat by default; `SOBER_REVIEW.md` only on explicit user request).
- The cycle's invocation MUST constitute the explicit user authorization that `sober-mode` requires; `sober-mode` does not need a separate `/sober-mode` from the user when invoked inside the cycle.
- The sober pass MUST be allowed to behave identically to direct `sober-mode` — including the option, on user request, to write `SOBER_REVIEW.md` to disk.

### FR5 — Early-exit branch

- When the user picks `early-exit` at the checkpoint, the cycle MUST NOT invoke `sober-mode`.
- The cycle MUST read `SHAME_LOG.md` (if present) and the drunk artifact directly, and MUST write `HANGOVER_INSIGHTS.md` in the working directory using the structure shipped at `skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md`.
- `HANGOVER_INSIGHTS.md` MUST include: a one-paragraph summary of what the drunk pass attempted, an explicit reason the PoC is not salvageable, a bulleted list of keep-worthy insights distilled from `SHAME_LOG.md`'s `Questionable Decisions`, `Names I Invented While Overconfident`, and `Final Confession` sections, and a pointer that the drunk PoC files were left in place for the user to inspect or remove.
- The cycle MUST NOT delete the drunk PoC files. Cleanup is the user's responsibility.
- If `SHAME_LOG.md` does not exist (trivial drunk output), the cycle MUST note this in `HANGOVER_INSIGHTS.md` and distill from the drunk artifact alone.

### FR6 — Stop branch

- When the user picks `stop` at the checkpoint, the cycle MUST end. No sober pass, no `HANGOVER_INSIGHTS.md`. Existing drunk artifact and `SHAME_LOG.md` MUST be left in place.

### FR7 — Output style and voice

- During the drunk pass, the cycle MUST preserve `drunk-mode`'s playful voice (per `skills/drunk-mode/SKILL.md` §Output Style).
- During the sober pass, the cycle MUST preserve `sober-mode`'s regretful, morning-after voice (per `skills/sober-mode/SKILL.md` §Output Style).
- The checkpoint message itself MAY use a hybrid "in-between" voice (e.g., a `🛑 Checkpoint` heading) but MUST be terse and decision-oriented.
- `HANGOVER_INSIGHTS.md` MAY use light playful framing in the header (e.g., `🫗 Hangover Insights`) but the body MUST be a sober, useful distillation — not chaos.

### FR8 — Compatibility with host workflows

- When `hangover-cycle` runs alongside another workflow skill (e.g., Superpowers, a TDD skill, a code-review skill), the host workflow remains authoritative for process, testing, review, verification, safety, and approval gates.
- The cycle MUST NOT skip, bypass, or shortcut any host-workflow step.
- The cycle MUST NOT claim that its early-exit branch satisfies a host-workflow review/verification requirement. Early-exit means "this drunk pass produced insights, not a salvageable artifact" — it does not satisfy a host workflow's own review gate.

### FR9 — Skill files

The skill MUST ship as:

```
skills/hangover-cycle/
  SKILL.md
  templates/
    HANGOVER_INSIGHTS.md
```

`SKILL.md` MUST contain: YAML frontmatter (`name`, `description`), a Core Instruction section, an Activation section listing the four trigger phrases, a Behavioral Contract section describing the five flow elements (drunk pass / checkpoint / sober pass / early-exit / stop), a Compatibility with Other Skills section, a Safety Constraints section, and a closing pointer to `ai-hangover-design.md`.

`HANGOVER_INSIGHTS.md` (template) MUST include placeholder sections: `Summary`, `Why the PoC Wasn't Salvageable`, `Insights Worth Keeping`, `Names Worth Reusing`, `Tests Worth Writing Next Time`, `Files Left In Place` (with the explicit note that the user owns cleanup).

### FR10 — Documentation surface updates

The following existing files MUST be updated so a user discovering the project from any entry point learns that there are three skills, not two:

- **`README.md`** — add `hangover-cycle` to the mode table (after `sober-mode`), add a brief usage section (under "Usage", after `### Sober Mode`), and add the third entry to the install snippet under "Installation". The comparison-first structure (the `/drunk-mode` → `SHAME_LOG.md` → `/sober-mode` strip, the Quick Demo, the Before/Shame/After section, and the feature-flag-sdk reference) MUST be preserved. Do not remove the feature-flag-sdk example.
- **`adapters/CLAUDE.md.example`** — add a third bullet under "Available skills" for `hangover-cycle` (skill body + template path) and a third activation rule line. Update the "two opt-in" phrasing to "three opt-in".
- **`adapters/AGENTS.md.example`** — same updates as `CLAUDE.md.example`.
- **`install/claude-code.md`** — add a third `cp -R` line for `hangover-cycle` in both project-local and global blocks of §1, add a third trigger bullet in §2, and add a third Verify prompt in §4.
- **`install/codex.md`** — same updates as `install/claude-code.md`, for the Codex install paths.
- **`ai-hangover-design.md`** — update mode-list sections only:
  - §1 Overview: change "It provides two explicit modes" to "It provides three explicit modes" and add `hangover-cycle` as the third bullet.
  - §5 Repository Structure: move the `hangover-cycle/` block out of the "Optional later addition" callout and into the main repo-structure listing (next to `drunk-mode/` and `sober-mode/`). Rename the speculative `HANGOVER_CYCLE.md` template filename to `HANGOVER_INSIGHTS.md` to match the actual deliverable. Delete the "The first version should probably ship only with: drunk-mode, sober-mode. `hangover-cycle` can be added later if the workflow proves useful." paragraph.
  - §13.1 MVP Files: add `skills/hangover-cycle/SKILL.md` and `skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md` to the file list.
  - §13.3 Later Additions: remove the `hangover-cycle skill` bullet (now shipped).
  - §14 Open Questions: remove the `Should hangover-cycle ship in v1, or should it wait until v2?` line (resolved — it ships).
  - §16 Final Recommended Shape: extend the code block to include `🫗 hangover-cycle` as the third entry.
- All other sections of `ai-hangover-design.md` MUST remain untouched.

## Non-Goals

- No new worked example for the cycle. The `examples/feature-flag-sdk` example is sufficient.
- No changes to `drunk-mode` or `sober-mode` skill bodies, templates, or behaviors.
- No changes to `phase-harness`, the supervisor skill, or harness lifecycle documentation.
- No new install guides for runtimes beyond Claude Code and Codex (Cursor/OpenCode/Gemini remain out of scope per the existing README's "Future runtimes" note).
- No automation of the early-exit decision; AI proposes, user confirms — no autonomous discard.
- No deletion of PoC files. The cycle never performs destructive file operations.
- No new top-level docs files. All updates land in files that already exist.

## Architecture

`hangover-cycle` is a meta-skill with no runtime dependencies beyond the two child skills already present in the repo. It is a single-session, single-flow state machine; there is no persisted state between sessions and no orchestration outside the user's chat turn.

```
┌────────────────────────────────────────────────────────────┐
│                  hangover-cycle (SKILL.md)                 │
│                                                            │
│  state: cycle activated by explicit user trigger           │
│     │                                                      │
│     ▼                                                      │
│  ┌──────────────────────────────┐                          │
│  │ Drunk Pass                   │  invokes drunk-mode      │
│  │ (skills/drunk-mode/SKILL.md) │  contract verbatim       │
│  └────────────┬─────────────────┘                          │
│               ▼                                            │
│  ┌──────────────────────────────┐                          │
│  │ Checkpoint                   │  cycle's own logic       │
│  │ (in-skill)                   │  3 options to user       │
│  └─────┬─────────┬──────────┬───┘                          │
│        ▼         ▼          ▼                              │
│   continue    early-exit   stop                            │
│        │         │          │                              │
│        ▼         ▼          ▼                              │
│  ┌─────────┐  ┌──────────┐ (end)                           │
│  │ Sober   │  │ Distill  │                                 │
│  │ Pass    │  │ → write  │                                 │
│  │ (sober- │  │ HANGOVER_│                                 │
│  │ mode)   │  │ INSIGHTS │                                 │
│  └─────────┘  └──────────┘                                 │
└────────────────────────────────────────────────────────────┘
```

The two boxes that say "invokes drunk-mode" / "invokes sober-mode" are the only places `hangover-cycle` touches the child skills. Both invocations are read-only with respect to the child skill files (the cycle does not modify their behavior; it relies on the published contract). Compatibility with other workflows is preserved because the child skills' own Compatibility with Other Skills sections already encode the right behavior — `hangover-cycle` does not need to re-derive it.

## Output Style

- **Drunk pass:** unchanged from direct `drunk-mode` — playful headings (`## 🍺 Drunk Output`, `## 🫣 Things I Know I Ignored`, etc.), `SHAME_LOG.md` written for meaningful work, code-header rule applied where appropriate.
- **Checkpoint:** terse and decision-oriented. Example shape (not normative):
  ```
  ## 🛑 Checkpoint

  Drunk pass produced: <one-line summary>
  SHAME_LOG.md: <written / skipped (trivial)>
  Cycle read: <salvageable PoC / insights-only>
  Recommendation: <continue / early-exit>

  Pick one:
   - continue   → run sober polish
   - early-exit → distill insights, write HANGOVER_INSIGHTS.md, leave PoC in place
   - stop       → end cycle, leave artifacts as-is
  ```
- **Sober pass:** unchanged from direct `sober-mode` — Morning Assessment → What Survives → What Was Embarrassing → Reconstructed Risk Map → Required Fixes → Suggested Tests → Sober Rewrite → Ship Readiness.
- **Early-exit:** `HANGOVER_INSIGHTS.md` written using the shipped template; in-chat acknowledgment that PoC files were left in place.

## Success Criteria

A reviewer (human or Codex gate) can verify all of the following on the resulting branch:

- **SC1** A file exists at `skills/hangover-cycle/SKILL.md` with YAML frontmatter containing `name: hangover-cycle` and a `description:` field whose text mentions all four trigger phrases (`/hangover-cycle`, `hangover-cycle`, `Hangover Cycle`, `Activate hangover-cycle`) and the words `opt-in`.
- **SC2** A file exists at `skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md` with the six section headings named in FR9: `Summary`, `Why the PoC Wasn't Salvageable`, `Insights Worth Keeping`, `Names Worth Reusing`, `Tests Worth Writing Next Time`, `Files Left In Place`.
- **SC3** `skills/hangover-cycle/SKILL.md` contains a section that documents the three checkpoint options `continue`, `early-exit`, and `stop`, each by exact name.
- **SC4** `skills/drunk-mode/SKILL.md` and `skills/sober-mode/SKILL.md` are byte-identical to their pre-change versions. `git diff` shows no changes to those two files.
- **SC5** `README.md` contains the substring `hangover-cycle` at least three times (mode table, install snippet, usage section). The substring `feature-flag-sdk` still appears at least once in `README.md`. The mermaid `flowchart LR` block in `README.md` is preserved (no removed lines).
- **SC6** `adapters/CLAUDE.md.example` and `adapters/AGENTS.md.example` each contain the substring `hangover-cycle`, and neither still contains the literal phrase `two opt-in creative-state skills` (it should read three).
- **SC7** `install/claude-code.md` and `install/codex.md` each contain the substring `hangover-cycle` at least twice (place-the-skills block + trigger list).
- **SC8** `ai-hangover-design.md` §1 contains the phrase `three explicit modes` (was `two`). The §14 `Open Questions` block no longer contains the line about `hangover-cycle` shipping in v1 vs v2. The §13.3 `Later Additions` block no longer contains a bullet that says only `hangover-cycle skill`. §13.1 lists `skills/hangover-cycle/SKILL.md`. §5 Repository Structure lists `hangover-cycle/` inside the main `skills/` tree (not under an "Optional later addition" block), and no longer contains the sentence `hangover-cycle can be added later if the workflow proves useful`. §16 code block contains `hangover-cycle`.
- **SC9** A `grep -rn "hangover-cycle" .` from the repo root returns hits in: `skills/hangover-cycle/SKILL.md`, `README.md`, both adapters, both install guides, and `ai-hangover-design.md`. No hits in `skills/drunk-mode/` or `skills/sober-mode/` (the two existing skills must not mention the cycle).

## Invariants

- **INV1 — Opt-in only.** `hangover-cycle/SKILL.md`'s `description:` frontmatter and its in-body `Activation` section both state that the skill activates only on explicit user invocation. The word `implicit` (or `implicitly`) must appear with a negation nearby (`must not activate implicitly` style) at least once in `SKILL.md`.
- **INV2 — Child skills unchanged.** No diff to `skills/drunk-mode/**` or `skills/sober-mode/**`.
- **INV3 — No safety bypass.** `hangover-cycle/SKILL.md` contains a Compatibility section that states the host workflow remains authoritative for testing/review/verification/approval, and a Safety Constraints section that explicitly forbids the cycle from claiming its early-exit branch satisfies a host workflow review/verification gate.
- **INV4 — No destructive file ops.** `hangover-cycle/SKILL.md` does not include any instruction to delete, remove, `rm`, `unlink`, or otherwise destroy files. A `grep -E '\b(rm|delete|unlink|remove)\b'` against `skills/hangover-cycle/SKILL.md` returns no hits in operative (non-quoted, non-prose-disclaiming) context. Acceptable: prose like "the cycle MUST NOT delete the drunk PoC files".
- **INV5 — Comparison-first README structure preserved.** `README.md` still opens with the same three-line code block (`/drunk-mode → create the mess / SHAME_LOG.md → document the shame / /sober-mode → clean it up`), still contains the Before / Shame / After section, still contains the feature-flag-sdk Quick Demo, and the existing mermaid block still has all of its original nodes (`A[User Prompt]`, `B[🍺 Drunk Mode]`, `C[Messy Prototype]`, `D[🫣 SHAME_LOG.md]`, `E[🧊 Sober Mode]`, `F[Cleaned Output]`) and edges. `hangover-cycle` may be added as a new node/edge, but the original nodes and edges must remain.
- **INV6 — Activation trigger consistency.** The four trigger phrases (`/hangover-cycle`, `hangover-cycle`, `Hangover Cycle`, `Activate hangover-cycle`) appear in `skills/hangover-cycle/SKILL.md`, both adapters, and both install guides. No adapter or install guide may add a trigger phrase not present in the skill body.
- **INV7 — Three-skill count language.** Anywhere the docs previously said "two skills" or "two opt-in" referring to this project's surface area, the wording must now reflect three (or be reworded to not say "two"). Check points: `README.md`, both adapters, both install guides, `ai-hangover-design.md` §1.

## Verification Plan

After implementation, run the following local checks (the Phase 6 harness-verify step will execute these mechanically; they are listed here so the implementer can self-verify before requesting review):

1. `test -f skills/hangover-cycle/SKILL.md && test -f skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md`
2. `grep -c 'hangover-cycle' README.md` returns ≥ 3.
3. `grep -c 'feature-flag-sdk' README.md` returns ≥ 1.
4. `git diff --name-only origin/main -- skills/drunk-mode skills/sober-mode` returns empty.
5. `grep -l 'hangover-cycle' adapters/CLAUDE.md.example adapters/AGENTS.md.example install/claude-code.md install/codex.md` returns all four paths.
6. `grep -c 'three explicit modes' ai-hangover-design.md` returns ≥ 1.
7. `grep -c 'two opt-in creative-state skills' adapters/CLAUDE.md.example adapters/AGENTS.md.example` returns 0 for both.
8. `grep -E '\b(continue|early-exit|stop)\b' skills/hangover-cycle/SKILL.md` produces hits for all three checkpoint option names.
9. Spot-check that the drunk-mode and sober-mode trigger lists in adapters/install-guides still appear unchanged for those two skills.

If any check fails, fix in place and re-run the full list. Only after all checks pass does the implementer hand off to the Codex eval gate.
