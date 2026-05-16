# ai-hangover v1 — Universal Skill Pair Spec

Related:
- Source design: `/Users/daniel/Desktop/projects/ai/ai-hangover/ai-hangover-design.md`
- Decision log: `/Users/daniel/Desktop/projects/ai/ai-hangover/.harness/2026-05-16-untitled-a791/decisions.md`

## Context & Decisions

`ai-hangover` ships two explicit, opt-in AI skills — 🍺 `drunk-mode` for bold creative output and 🧊 `sober-mode` for careful review — connected by a single forensic artifact, `SHAME_LOG.md`. The full behavioral design lives in `ai-hangover-design.md` (sections 1–11) and is treated as authoritative on tone, behavioral rules, templates, and safety. This document does **not** restate that design; it captures the **delivery contract** for v1: which files ship, how they are organized to be runtime-agnostic, and which open questions are resolved.

Phase 1 decisions (resolved with the developer in-session — full rationale in the decision log):

- **D1. Runtime install guides in v1: Claude Code + Codex only.** Cursor / OpenCode / Gemini CLI are noted in the README as "future" but ship no guide in v1.
- **D2. Examples are deferred.** No `examples/` directory in v1. A separate session after v1 lands will add example artifacts (coding / product / writing).
- **D3. `SOBER_REVIEW.md`: chat output by default; file written only on explicit user request.** Both behaviors are documented in `sober-mode/SKILL.md`; the file template still ships under `skills/sober-mode/templates/SOBER_REVIEW.md` for the on-request path.
- **D4. Skill descriptions are English-only.** Korean trigger phrases from `ai-hangover-design.md` §4.1 / §4.2 are **excluded** from the YAML `description` fields. (Korean activation continues to work via the host runtime's matching — the design's Korean examples are not removed from `ai-hangover-design.md`, they are only kept out of the skill metadata.)
- **D5. Repository layout is `skills/ + adapters/ + install/`** at the repository root, flat (not nested under `docs/`).
- **D6. Drunk Mode "DRUNK MODE PROTOTYPE" code header (design §7.5) is opt-in-by-context:** added by default when output is prototype / first-draft code; suppressed when the user explicitly asks for "clean", "final", or "production" output. The skill body encodes this rule; no flag is exposed.
- **D7. File-edit authority is delegated to the host runtime.** `drunk-mode/SKILL.md` does not grant or deny edit permissions; it states the behavioral rule ("if you can edit, write fast; always log to `SHAME_LOG.md`; never bypass safety constraints from the host workflow"). This keeps the body instruction-only.
- **D8. Resolved design open questions** (`ai-hangover-design.md` §14): `hangover-cycle` → v2 (not in v1); Korean triggers in description → no (D4); `SHAME_LOG.md` mandatory → meaningful work only (per design §8.2); `SOBER_REVIEW.md` file → on-request (D3); Drunk Mode file edits → host-delegated (D7); code header → opt-in-by-context (D6); alcohol metaphor responsibility note → **yes**, a short note ships in `README.md` and is referenced from both `SKILL.md` files.

## Complexity

Medium — nine new markdown files across three new directories, no code, but the skill bodies and adapter examples must stay self-consistent and runtime-agnostic together.

## Goals

1. Ship runtime-agnostic skill bodies (`skills/drunk-mode/SKILL.md`, `skills/sober-mode/SKILL.md`) that work as-is when installed into any compliant agent runtime.
2. Ship the two artifact templates (`SHAME_LOG.md`, `SOBER_REVIEW.md`) referenced by the skill bodies.
3. Ship two runtime-specific install guides (Claude Code, Codex) and two adapter examples (`AGENTS.md.example`, `CLAUDE.md.example`) so a user can wire the skills into their own project in under five minutes.
4. Ship a `README.md` that positions the project, links every shipped file, and includes the alcohol-metaphor responsibility note.

## Non-Goals

- No examples directory (deferred per D2).
- No `hangover-cycle` skill (deferred to v2 per D8).
- No install guides for Cursor / OpenCode / Gemini CLI in v1 (D1).
- No CI, no tests, no linter configuration, no LICENSE-management automation. (A plain `LICENSE` file is **optional** and may be added by the implementer if trivial; it is not gated.)
- No editing of `ai-hangover-design.md`. The existing design file is left untouched and is treated as the canonical behavioral reference.
- No runtime-specific syntax inside skill bodies. Specifically: no `@tool` directives, no Claude-`<tags>`, no Codex-prompt markers, no slash-command frontmatter beyond the documented YAML `name` + `description`.

## Repository Layout (v1)

```
ai-hangover/
  README.md                                 NEW
  ai-hangover-design.md                     EXISTING — unchanged
  skills/
    drunk-mode/
      SKILL.md                              NEW
      templates/
        SHAME_LOG.md                        NEW
    sober-mode/
      SKILL.md                              NEW
      templates/
        SOBER_REVIEW.md                     NEW
  adapters/
    AGENTS.md.example                       NEW
    CLAUDE.md.example                       NEW
  install/
    claude-code.md                          NEW
    codex.md                                NEW
  docs/                                     EXISTING — unchanged
  .harness/                                 EXISTING — unchanged
```

Exactly nine new files. Any additional file added by the implementer (e.g., `LICENSE`) counts as out-of-scope-but-allowed; the Success Criteria below only check the nine.

## File Contracts

Each file's intent and required content is fixed below. Wording is the implementer's choice as long as the listed elements are present and the runtime-agnostic constraint holds.

### `skills/drunk-mode/SKILL.md`

YAML frontmatter:
- `name: drunk-mode`
- `description:` — single-paragraph English description. MUST mention at least these activation triggers verbatim: `/drunk-mode`, `drunk-mode`, `Drunk Mode`, `Activate drunk-mode`. MUST state the skill is opt-in and MUST state it does not override safety / review / verification rules from other active skills.

Body sections (any order, all required):
1. Core instruction (paraphrase or quote design §7.2).
2. Behavioral rules — "should" list and "should not" list (cover the design §7.3 items).
3. `SHAME_LOG.md` requirement — meaningful-work rule (design §8.2) and a pointer to `templates/SHAME_LOG.md`.
4. Output style guidance (design §7.4 playful section titles allowed).
5. Code-header rule (design §7.5) phrased as the D6 opt-in-by-context behavior.
6. File-edit rule (D7): defer to host runtime authority; always log to `SHAME_LOG.md`; never bypass safety constraints.
7. Compatibility with other skills (design §10.1 wording).
8. Safety constraints (design §11 — domains listed: auth, secrets, payments, migrations, destructive ops, production deployment, user data).
9. A one-line pointer back to `ai-hangover-design.md` for the full design.

The body MUST NOT contain runtime-specific syntax (see Invariants).

### `skills/sober-mode/SKILL.md`

YAML frontmatter:
- `name: sober-mode`
- `description:` — single-paragraph English description. MUST mention at least these activation triggers verbatim: `/sober-mode`, `sober-mode`, `Sober Mode`, `Activate sober-mode`. MUST state the skill is opt-in. MUST state it reads `SHAME_LOG.md` when available.

Body sections (any order, all required):
1. Core instruction (paraphrase or quote design §9.2).
2. Behavioral rules — "should" list and "should not" list (cover design §9.3).
3. `SHAME_LOG.md` reading rule (mandatory when the file exists).
4. Output style — describe the chat-output structure from design §9.4 as the default; describe the file-output path (`SOBER_REVIEW.md`, using `templates/SOBER_REVIEW.md`) as on-request per D3.
5. Compatibility with other skills (design §10.1 wording).
6. A one-line pointer back to `ai-hangover-design.md`.

The body MUST NOT contain runtime-specific syntax (see Invariants).

### `skills/drunk-mode/templates/SHAME_LOG.md`

A copy of the template in design §8.3, verbatim or near-verbatim. Must include every section header from the design template: Summary, Active Context, Questionable Decisions (with the seven sub-fields including Shame level), Things I Did Not Verify, Names I Invented While Overconfident, Tests I Pretended Future Me Would Write, Final Confession. The shame-level scale (design §8.4, 1–10) MUST be referenced either inline or as a comment.

### `skills/sober-mode/templates/SOBER_REVIEW.md`

A copy of the chat-output structure from design §9.4 as a fillable file template. Must include every section header from the design template: Morning Assessment, What Survives, What Was Embarrassing, Reconstructed Risk Map (with the `| Drunk decision | Risk | Fix |` table), Required Fixes, Suggested Tests, Sober Rewrite, Ship Readiness (with the four yes/no fields).

### `adapters/AGENTS.md.example`

A short, copy-pasteable `AGENTS.md` snippet (≤ 60 lines) showing how a project tells a runtime that reads `AGENTS.md` (Codex, etc.) that `ai-hangover` is available. MUST:
- Name both skills.
- Point at `skills/drunk-mode/SKILL.md` and `skills/sober-mode/SKILL.md`.
- State the opt-in rule (no implicit activation).
- Be valid Markdown that a user could literally `cp adapters/AGENTS.md.example AGENTS.md` and edit.

### `adapters/CLAUDE.md.example`

Same intent as `AGENTS.md.example` but for `CLAUDE.md`-reading runtimes (Claude Code). Same MUST list. May reuse 80%+ of the AGENTS example; the difference is the filename and any Claude-specific phrasing the implementer chooses (still no Claude-only syntax inside the skill bodies, but the **adapter example file** is allowed to mention Claude-specific paths like `~/.claude/`).

### `install/claude-code.md`

Step-by-step install for Claude Code. MUST cover:
- Where to place `skills/drunk-mode/` and `skills/sober-mode/` (project-local vs. global path).
- How the user opts in (trigger phrases referenced).
- How to wire `adapters/CLAUDE.md.example` into the user's `CLAUDE.md` (or skip it).
- A verification snippet: a one-line user prompt that should activate `drunk-mode`, and a one-line prompt that should activate `sober-mode`.

### `install/codex.md`

Same shape, for Codex. MUST cover the analogous four points (skill placement, opt-in, `AGENTS.md.example` wiring, verification snippet).

### `README.md`

MUST contain:
1. Project tagline (design §12 wording acceptable).
2. Short description (design §12.1 acceptable).
3. Link to every shipped file (relative paths to the nine new files above plus `ai-hangover-design.md`).
4. A one-paragraph alcohol-metaphor responsibility note (paraphrase of design §11.1) — this resolves design §14 Q7.
5. A "Future runtimes" line naming Cursor / OpenCode / Gemini CLI as not-yet-supported (D1).
6. A "v2 / later" line naming `hangover-cycle` and the examples directory as deferred (D2, D8).

## Cross-File Consistency Requirements

These exist because the skill body and the templates reference each other, and the install guides reference the adapter examples.

- C1. `skills/drunk-mode/SKILL.md` MUST reference `templates/SHAME_LOG.md` by relative path at least once.
- C2. `skills/sober-mode/SKILL.md` MUST reference both `SHAME_LOG.md` (as the input it reads) and `templates/SOBER_REVIEW.md` (as the optional file-output template) at least once each.
- C3. `install/claude-code.md` MUST reference `adapters/CLAUDE.md.example`.
- C4. `install/codex.md` MUST reference `adapters/AGENTS.md.example`.
- C5. `README.md` MUST link to all eight other shipped files **and** to `ai-hangover-design.md` (nine relative links total).

## Success Criteria

A v1 implementation passes if **all** of the following are true after `git status` shows a clean working tree:

1. **Files-present check.** Every path listed in the Repository Layout exists and is non-empty:
   - `README.md`
   - `skills/drunk-mode/SKILL.md`
   - `skills/drunk-mode/templates/SHAME_LOG.md`
   - `skills/sober-mode/SKILL.md`
   - `skills/sober-mode/templates/SOBER_REVIEW.md`
   - `adapters/AGENTS.md.example`
   - `adapters/CLAUDE.md.example`
   - `install/claude-code.md`
   - `install/codex.md`

2. **Frontmatter check.** `skills/drunk-mode/SKILL.md` and `skills/sober-mode/SKILL.md` each begin with a YAML frontmatter block (`---` … `---`) whose first ten lines contain `name:` and `description:` keys.
   - `grep -E '^name: drunk-mode$' skills/drunk-mode/SKILL.md` returns one match.
   - `grep -E '^name: sober-mode$' skills/sober-mode/SKILL.md` returns one match.

3. **Trigger-mention check.** Each skill description mentions its core triggers (count = matching lines from `grep`):
   - `grep -cE '/drunk-mode|Drunk Mode|drunk-mode' skills/drunk-mode/SKILL.md` ≥ 3.
   - `grep -cE '/sober-mode|Sober Mode|sober-mode' skills/sober-mode/SKILL.md` ≥ 3.

4. **Runtime-agnostic body check.** Inside the two skill bodies (`skills/drunk-mode/SKILL.md` and `skills/sober-mode/SKILL.md`):
   - `grep -nE 'CLAUDE\.md|~/\.claude|claude_desktop_config|<\s*(tool|tools|tool_use|antml:)' skills/drunk-mode/SKILL.md skills/sober-mode/SKILL.md` returns zero matches.
   - `grep -nE 'codex\.toml|\.codex/|AGENTS\.md\b' skills/drunk-mode/SKILL.md skills/sober-mode/SKILL.md` returns zero matches.
   - (Adapter example files and install guides are NOT subject to this check — they are allowed to name `CLAUDE.md`, `AGENTS.md`, `~/.claude`, etc.)

5. **Cross-reference check (C1–C5):**
   - `grep -F 'templates/SHAME_LOG.md' skills/drunk-mode/SKILL.md` ≥ 1.
   - `grep -F 'SHAME_LOG.md' skills/sober-mode/SKILL.md` ≥ 1 **and** `grep -F 'templates/SOBER_REVIEW.md' skills/sober-mode/SKILL.md` ≥ 1.
   - `grep -F 'adapters/CLAUDE.md.example' install/claude-code.md` ≥ 1.
   - `grep -F 'adapters/AGENTS.md.example' install/codex.md` ≥ 1.
   - `README.md` contains link text or relative paths to every other shipped file plus `ai-hangover-design.md` (nine links total).

6. **Template-completeness check.**
   - `skills/drunk-mode/templates/SHAME_LOG.md` contains the headings `Summary`, `Active Context`, `Questionable Decisions`, `Things I Did Not Verify`, `Names I Invented While Overconfident`, `Tests I Pretended Future Me Would Write`, `Final Confession`. (`grep -E '^##? ' template-file` returns ≥ 7 matches with those names present.)
   - `skills/sober-mode/templates/SOBER_REVIEW.md` contains the headings `Morning Assessment`, `What Survives`, `What Was Embarrassing`, `Reconstructed Risk Map`, `Required Fixes`, `Suggested Tests`, `Sober Rewrite`, `Ship Readiness`.

7. **Korean-trigger absence in skill descriptions (D4).** Inside the YAML frontmatter region of each `SKILL.md` (the lines between the first `---` and the second `---`), no Hangul codepoints appear.
   - `awk '/^---$/{c++; next} c==1' skills/drunk-mode/SKILL.md | grep -cP '[\x{AC00}-\x{D7A3}]'` returns `0`.
   - Same for `skills/sober-mode/SKILL.md`.

8. **README responsibility note (design §14 Q7).** `README.md` mentions both:
   - one alcohol-metaphor word (`alcohol`, `drinking`, `metaphor`, or `responsibly`), and
   - a non-encouragement clause (e.g., `does not encourage`, `is not medical advice`, `should not be used`).
   - `grep -iE 'alcohol|drinking|metaphor|responsibly' README.md` ≥ 1 AND `grep -iE 'not encourage|not medical|should not|is not' README.md` ≥ 1.

9. **No untouched-file mutation.** `ai-hangover-design.md` is byte-identical to its state at the start of Phase 3.
   - `git diff --name-only` after Phase 3 implementation does NOT list `ai-hangover-design.md`.

## Invariants

These constraints hold throughout v1 implementation and are checked by Success Criteria #4, #7, #9 above.

- **I1. Skill bodies are runtime-agnostic.** No Claude-only or Codex-only syntax inside `skills/drunk-mode/SKILL.md` or `skills/sober-mode/SKILL.md`. Specifically, the skill bodies MUST NOT contain any of: `CLAUDE.md` token, `AGENTS.md` token, `~/.claude` path fragment, `claude_desktop_config` token, `codex.toml` token, `.codex/` path fragment, `<tool>` / `<tools>` / `<tool_use>` / `<` markup. (These tokens are permitted in adapter examples and install guides.)
- **I2. Skill descriptions are English-only.** No Hangul codepoints (`U+AC00`–`U+D7A3`) appear anywhere inside the YAML frontmatter blocks of the two `SKILL.md` files.
- **I3. `ai-hangover-design.md` is not edited.** The file remains byte-identical to its current state.
- **I4. Templates are direct reflections of design §8.3 / §9.4.** Section headings match the design document; the implementer may not invent new top-level sections in the templates.
- **I5. Opt-in is mandatory.** Both `SKILL.md` files state explicitly that activation is opt-in and that the skill does not activate implicitly.

## Out-of-Scope Clarifications

- The design file itself (`ai-hangover-design.md`) already lives in the repo root and is the canonical behavioral reference. Phase 3 does not edit it.
- `hangover-cycle` (design §5 optional, §14 Q1) is not part of v1.
- The examples directory (`examples/coding/`, `examples/product/`, `examples/writing/`) is not part of v1.
- Test harness, CI, package publishing, badges, screenshots, demo videos, contribution guide — all out of scope.
- `LICENSE` — optional and not graded.

## Risks & Mitigations

| Risk | Mitigation |
|---|---|
| Implementer copies Claude-specific syntax into a skill body out of habit. | Success Criteria #4 grep checks catch this; Invariant I1 is explicit. |
| Skill body and adapter example drift apart. | Cross-reference checks C1–C5 force consistency. |
| `SHAME_LOG.md` template deviates from design §8.3, breaking Sober Mode's read contract. | Template-completeness check (Success Criteria #6) enforces section headings. |
| README forgets the alcohol-metaphor note, leaving the project tonally unsafe. | Success Criteria #8 checks for the note. |
| Future runtime support (Cursor, Gemini) requires re-architecting if v1 makes Claude/Codex assumptions. | Runtime-agnostic invariant (I1) is enforced now; future install guides only need to add `install/<runtime>.md` and optionally an adapter example. |
