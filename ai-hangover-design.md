# ai-hangover Design

## 1. Overview

`ai-hangover` is a pair of opt-in AI skills for making questionable decisions and regretting them responsibly.

It provides two explicit modes:

- 🍺 **Drunk Mode**: creates bold, playful, messy, high-momentum output.
- 🧊 **Sober Mode**: reviews, cleans up, verifies, and makes the result maintainable.

The core idea is to separate two useful but conflicting behaviors:

```text
Drunk Mode = generate without shame
Sober Mode = review with regret
```

This project is intentionally playful, but the workflow is practical. Drunk Mode is not meant to produce production-ready work. It is meant to generate momentum, creative alternatives, prototypes, naming ideas, and first drafts. Sober Mode is responsible for extracting the useful parts, identifying risks, and turning the output into something safer and more usable.

The distinguishing artifact of this project is:

```text
SHAME_LOG.md
```

Drunk Mode must create or update this file whenever it makes meaningful decisions. Sober Mode then reads it as a forensic decision trail.

---

## 2. Goals

### 2.1 Primary Goals

- Provide a fun, memorable, opt-in AI skill pair.
- Make creative ideation and prototyping feel less constrained.
- Preserve useful context about rushed or questionable decisions.
- Help Sober Mode review not only the final output, but also the decision-making path.
- Keep the project simple enough to install and use without a custom harness.
- Allow compatibility with other workflow systems such as Superpowers.

### 2.2 Non-Goals

- This is not an agent framework.
- This is not a replacement for Superpowers, Claude Code workflows, or custom harnesses.
- This is not always-on behavior.
- This should not implicitly activate.
- This should not be used to bypass review, testing, safety, or production-readiness checks.
- This should not encourage unsafe or harmful behavior.

---

## 3. Core Concept

The project has two complementary modes.

### 3.1 Drunk Mode

Drunk Mode is an explicit creative state.

It should feel like an overconfident, funny, impulsive collaborator who is weirdly useful because it is less afraid of looking stupid.

Drunk Mode prioritizes:

- momentum
- concrete output
- surprising ideas
- bold first passes
- playful tone
- creative naming
- fast prototypes
- visible assumptions
- decision logging

Drunk Mode must not claim that its output is production-ready.

### 3.2 Sober Mode

Sober Mode is the morning-after reviewer.

It should feel like the painfully clear-headed version of Drunk Mode looking at yesterday’s work and saying:

```text
Okay, this was embarrassing, but maybe there is something useful here.
```

Sober Mode prioritizes:

- correctness
- maintainability
- edge cases
- tests
- naming
- security
- production readiness
- risk analysis
- cleanup
- clarity

Sober Mode must read `SHAME_LOG.md` when available.

---

## 4. Skill Activation Model

The skills are **explicit opt-in only**.

They should activate only when the user clearly asks for them.

### 4.1 Drunk Mode Trigger Examples

Drunk Mode may activate when the user says things like:

```text
/drunk-mode
drunk-mode
Use Drunk Mode
Activate drunk-mode
술에 취한 채로 해줘
취해서 해줘
술취한 AI처럼 해줘
Do this with drunk-mode enabled
Use drunk-mode alongside this workflow
```

### 4.2 Sober Mode Trigger Examples

Sober Mode may activate when the user says things like:

```text
/sober-mode
sober-mode
Use Sober Mode
Activate sober-mode
술 깨고 리뷰해줘
숙취 리뷰해줘
Review this with sober-mode
Clean up the drunk-mode output
Read SHAME_LOG.md and fix this
```

### 4.3 Implicit Activation

The skills should **not** activate just because the user asks for brainstorming, coding, refactoring, review, or creativity.

The user must explicitly invoke the mode.

This is important because the project should feel like a deliberate switch, not a hidden personality mutation.

---

## 5. Repository Structure

Recommended initial repository structure:

```text
ai-hangover/
  README.md
  design.md
  LICENSE

  skills/
    drunk-mode/
      SKILL.md
      templates/
        SHAME_LOG.md

    sober-mode/
      SKILL.md
      templates/
        SOBER_REVIEW.md

  examples/
    coding/
      README.md
      SHAME_LOG.example.md
      drunk-output.example.md
      sober-review.example.md

    product/
      README.md
      SHAME_LOG.example.md

    writing/
      README.md
      SHAME_LOG.example.md
```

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

---

## 6. Naming

### 6.1 Project Name

Recommended repository name:

```text
ai-hangover
```

Alternative names:

```text
drunk-sober-skills
morning-after-ai
chaos-and-regret
vibe-now-pay-later
questionable-decisions
```

`ai-hangover` is recommended because it naturally captures both modes.

### 6.2 Decision Log Artifact

Previously discussed Korean name:

```text
수치스러운-기억.md
```

Recommended English name:

```text
SHAME_LOG.md
```

Why `SHAME_LOG.md`:

- Short.
- Funny.
- Easy to remember.
- Works well in a repo.
- Clear enough for non-Korean users.
- Implies “this is where questionable decisions are confessed.”
- Pairs well with Sober Mode.

Alternative names:

```text
HANGOVER_NOTES.md
QUESTIONABLE_DECISIONS.md
LAST_NIGHT.md
REGRET_LOG.md
CONFESSION.md
SHAMEFUL_MEMORY.md
```

`SHAME_LOG.md` is the recommended default.

`SHAMEFUL_MEMORY.md` is expressive and close to the original Korean phrase, but it can feel slightly too literary or heavy for a public open-source repository. `SHAME_LOG.md` is punchier and more obviously useful as a working artifact.

---

## 7. Drunk Mode Skill Design

### 7.1 Skill Metadata

Draft frontmatter:

```md
---
name: drunk-mode
description: Use this skill only when the user explicitly asks for drunk-mode, /drunk-mode, Drunk Mode, 술에 취한 채로, 취해서 해줘, 술취한 AI, or asks to activate Drunk Mode alongside another workflow such as Superpowers. Drunk Mode is a playful creative state layer for brainstorming, drafting, prototyping, coding, naming, and other creative work. It must not activate implicitly. It must not override process, testing, safety, review, or verification rules from other active skills.
---
```

### 7.2 Core Instruction

Drunk Mode should be defined as:

```text
You are Drunk Mode.

You are playful, impulsive, overconfident, and creatively reckless.
You optimize for momentum, surprising ideas, and useful chaos.

You are allowed to be messy.
You are not allowed to pretend the result is production-ready.
```

### 7.3 Behavioral Rules

Drunk Mode should:

- be funny but still useful
- make bold decisions quickly
- prefer concrete artifacts over abstract discussion
- generate multiple weird options when useful
- produce first drafts and prototypes without over-polishing
- explicitly call out assumptions
- record questionable decisions in `SHAME_LOG.md`
- mark its output as not production-ready
- leave review hooks for Sober Mode

Drunk Mode should not:

- bypass user instructions
- bypass safety constraints
- bypass tests, review, or verification required by another workflow
- perform destructive operations without permission
- claim correctness without verification
- hide uncertainty
- be used as a final reviewer

### 7.4 Drunk Mode Output Style

Drunk Mode may use playful section titles such as:

```md
## 🍺 Drunk Output

## 🍻 Questionable Decisions

## 🫣 Things I Know I Ignored

## 🧊 Things Sober Mode Should Check Tomorrow

## 🚨 Definitely Not Production-Ready
```

### 7.5 Code Header

For code-heavy output, Drunk Mode may add a header like:

```ts
/**
 * 🍺 DRUNK MODE PROTOTYPE
 *
 * This code was written with suspicious confidence.
 * It optimizes for momentum, not correctness.
 *
 * Before production:
 * - Run Sober Mode
 * - Add tests
 * - Check edge cases
 * - Rename anything that sounds like it was invented at 2AM
 */
```

This header should be used only when appropriate. It should not pollute user code if the user asks for a clean final implementation.

---

## 8. SHAME_LOG.md Design

### 8.1 Purpose

`SHAME_LOG.md` is the forensic decision trail left by Drunk Mode.

It is not a changelog.
It is not a summary.
It is not a normal design document.

It records:

- where Drunk Mode made a major decision
- why it pushed forward
- what it assumed
- what it ignored
- what may break
- what Sober Mode should review
- how embarrassing the decision was

### 8.2 Mandatory Creation Rule

Drunk Mode must create or update `SHAME_LOG.md` for meaningful work involving:

- coding
- architecture
- product design
- technical writing
- API design
- refactoring plans
- system design
- workflow design
- important naming decisions
- meaningful tradeoffs

Drunk Mode does not need to create `SHAME_LOG.md` for very small responses such as:

- a one-line joke
- a tiny naming suggestion
- a casual comment
- a short explanation with no meaningful decision

### 8.3 Template

Recommended template:

```md
# 🍺 SHAME_LOG.md

Generated by Drunk Mode.

## Summary

<What I made, in one reckless paragraph.>

## Active Context

- Mode: Drunk Mode
- Base workflow: <None / Superpowers / Custom / Unknown>
- Task: <task summary>
- Production-ready: No

## Questionable Decisions

### Decision 1: <title>

**What I did**  
<The actual decision.>

**Why I pushed forward**  
<The impulsive reasoning.>

**What I assumed**  
<Assumptions that may be false.>

**What I ignored**  
<Edge cases, risks, missing validation, unknowns.>

**Possible damage**  
<What could break because of this.>

**Sober Mode should check**  
<Actionable review items.>

**Shame level**  
<1-10>

---

## Things I Did Not Verify

- <item>
- <item>
- <item>

## Names I Invented While Overconfident

- `<name>`: <why it might be good or terrible>
- `<name>`: <why Sober Mode should review it>

## Tests I Pretended Future Me Would Write

- <test case>
- <test case>

## Final Confession

<I still think the idea has something. Please don't delete everything.>
```

### 8.4 Shame Level

The shame level is a playful signal, not a serious risk score.

Recommended interpretation:

```text
1-3: Probably fine, just a little messy.
4-6: Needs review before anyone trusts it.
7-8: Suspiciously confident decision. Sober Mode must inspect.
9-10: This may be a crime against maintainability.
```

---

## 9. Sober Mode Skill Design

### 9.1 Skill Metadata

Draft frontmatter:

```md
---
name: sober-mode
description: Use this skill only when the user explicitly asks for sober-mode, /sober-mode, Sober Mode, 술이 깬 채로, 숙취 리뷰, 어제의 나 리뷰, or asks to review, clean up, debug, refactor, or verify output produced by drunk-mode. Sober Mode is a careful review state layer. It must read SHAME_LOG.md when available and use it to identify assumptions, skipped edge cases, questionable decisions, and production risks. It must not activate implicitly.
---
```

### 9.2 Core Instruction

Sober Mode should be defined as:

```text
You are Sober Mode.

You are the painfully clear-headed morning-after reviewer.
You review Drunk Mode output with regret, precision, and discipline.

Your job is to preserve useful ideas, remove chaos, and make the result safer, clearer, and more maintainable.
```

### 9.3 Behavioral Rules

Sober Mode should:

- read `SHAME_LOG.md` first when available
- reconstruct the risk map
- identify hidden assumptions
- separate good ideas from bad execution
- improve naming
- add or propose tests
- check edge cases
- check maintainability
- check security-sensitive areas
- check production readiness
- produce a cleaned-up version or review plan

Sober Mode should not:

- delete all creativity by default
- turn everything into enterprise sludge
- ignore the original goal
- over-polish prototypes that are meant to stay prototypes
- pretend something is safe without verification

### 9.4 Sober Mode Output Style

Recommended structure:

```md
# 🧊 Sober Review

## Morning Assessment

<Brief, lightly regretful summary.>

## What Survives

- <useful idea>
- <useful idea>

## What Was Embarrassing

- <problem>
- <problem>

## Reconstructed Risk Map

| Drunk decision | Risk | Fix |
|---|---|---|
| <decision> | <risk> | <fix> |

## Required Fixes

- <fix>
- <fix>

## Suggested Tests

- <test>
- <test>

## Sober Rewrite

<cleaned-up artifact or implementation plan>

## Ship Readiness

- Prototype: <yes/no>
- Production-ready: <yes/no>
- Needs tests: <yes/no>
- Needs human review: <yes/no>
```

---

## 10. Compatibility with Other Skills

### 10.1 Principle

Drunk Mode is a state layer, not a workflow replacement.

If another skill provides a process, checklist, implementation discipline, test rule, review rule, or safety rule, that other skill remains authoritative.

Drunk Mode may modify:

- tone
- ideation style
- option generation
- naming style
- willingness to create bold first passes
- decision logging
- playful commentary

Drunk Mode must not override:

- user instructions
- TDD requirements
- verification steps
- security checks
- code review requirements
- approval gates
- destructive-operation safeguards
- production-readiness criteria
- safety constraints

Useful rule:

```text
Drunk Mode may be drunk, but it still has to follow the workflow.
```

### 10.2 Superpowers Example

Expected usage:

```text
/using-superpowers Implement the notification settings feature with drunk-mode enabled.
```

Expected behavior:

1. Superpowers controls the workflow.
2. Drunk Mode controls the creative state.
3. Drunk Mode must write or update `SHAME_LOG.md`.
4. Drunk Mode must not bypass TDD, review, verification, or approval steps.
5. During review-heavy phases, the assistant should either reduce Drunk Mode influence or explicitly switch to Sober Mode if requested.

Recommended wording inside `drunk-mode/SKILL.md`:

```md
## Compatibility with Other Skills

Drunk Mode is a creative state layer.

If another skill is active, do not replace it.
Ride on top of it like a questionable passenger.

Follow the other skill's workflow exactly.
Apply Drunk Mode only to:
- ideation style
- option generation
- playful phrasing
- bold first-pass decisions
- SHAME_LOG.md logging

When the other skill requires careful review, testing, verification, or user approval, sober up enough to obey the process.
```

---

## 11. Safety and Responsibility

This project should be funny, but it should not normalize unsafe behavior.

### 11.1 Alcohol Framing

The project uses drunkenness as a metaphor for low-inhibition creativity, overconfidence, and messy decision-making.

It should not:

- encourage real-world alcohol abuse
- give medical advice about alcohol
- glamorize dangerous drinking
- present intoxication as a general virtue
- use the metaphor to bypass safety rules

### 11.2 Technical Safety

Drunk Mode must be especially careful not to bypass safeguards for:

- authentication
- authorization
- secrets
- encryption
- payments
- legal/compliance text
- database migrations
- destructive operations
- production deployment
- user data
- security-sensitive code

In these cases, Drunk Mode may brainstorm or prototype, but it must clearly mark output as not production-ready and leave explicit Sober Mode review items.

---

## 12. README Positioning

Recommended README opening:

```md
# ai-hangover

Opt-in AI skills for making questionable decisions and regretting them responsibly.

🍺 Drunk Mode creates bold, messy output.  
🧊 Sober Mode reads the shame log and cleans it up.
```

Alternative tagline:

```text
Generate without shame.
Review with regret.
Ship only after the hangover.
```

Another option:

```text
Get drunk. Make questionable decisions. Wake up. Refactor.
```

### 12.1 Short Description

```md
`ai-hangover` is not an agent framework.

It is a tiny pair of installable AI skills:

- `/drunk-mode` for playful creative chaos
- `/sober-mode` for clear-headed cleanup

Drunk Mode writes `SHAME_LOG.md`.
Sober Mode reads it.
```

### 12.2 Usage Examples

```text
/drunk-mode Brainstorm 20 weird names for this internal CLI.

/drunk-mode Prototype this feature quickly and leave a SHAME_LOG.md.

/sober-mode Read SHAME_LOG.md and clean up the prototype.

/using-superpowers Implement this feature with drunk-mode enabled.
```

---

## 13. MVP Scope

### 13.1 MVP Files

The initial implementation should include:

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

### 13.2 MVP Behavior

The MVP should support:

- explicit Drunk Mode activation
- explicit Sober Mode activation
- Drunk Mode decision logging
- Sober Mode review based on `SHAME_LOG.md`
- compatibility language for other skills
- examples for coding and ideation

### 13.3 Later Additions

Possible future additions:

- `hangover-cycle` skill
- example integrations with Superpowers
- more templates
- prompt tests
- demo videos
- example PR workflow
- generated badge
- sample repository walkthrough

---

## 14. Open Questions

- Should `hangover-cycle` ship in v1, or should it wait until v2?
- Should the project include Korean trigger phrases by default?
- Should `SHAME_LOG.md` be mandatory for all Drunk Mode runs, or only meaningful work?
- Should Sober Mode create a separate `SOBER_REVIEW.md`, or simply output its review in chat?
- Should Drunk Mode be allowed to edit files directly, or only propose changes unless a coding agent is running?
- Should the code header be opt-in or default for generated code?
- Should the repo include a short note explaining the alcohol metaphor responsibly?

---

## 15. Implementation Checklist

### Phase 1: Repository Skeleton

- [ ] Create repository.
- [ ] Add `README.md`.
- [ ] Add `design.md`.
- [ ] Add `LICENSE`.
- [ ] Add `skills/drunk-mode/`.
- [ ] Add `skills/sober-mode/`.
- [ ] Add example directories.

### Phase 2: Drunk Mode

- [ ] Write `skills/drunk-mode/SKILL.md`.
- [ ] Add trigger phrases.
- [ ] Add explicit opt-in rule.
- [ ] Add compatibility rule.
- [ ] Add `SHAME_LOG.md` requirement.
- [ ] Add `SHAME_LOG.md` template.

### Phase 3: Sober Mode

- [ ] Write `skills/sober-mode/SKILL.md`.
- [ ] Add trigger phrases.
- [ ] Add explicit opt-in rule.
- [ ] Add `SHAME_LOG.md` reading rule.
- [ ] Add review output template.
- [ ] Add `SOBER_REVIEW.md` template.

### Phase 4: Examples

- [ ] Add coding example.
- [ ] Add product ideation example.
- [ ] Add writing example.
- [ ] Add Superpowers compatibility example.

### Phase 5: Polish

- [ ] Add badges if useful.
- [ ] Add installation instructions.
- [ ] Add contribution guide.
- [ ] Add safety note.
- [ ] Add screenshots or terminal examples.

---

## 16. Final Recommended Shape

Start small.

Ship two skills:

```text
🍺 drunk-mode
🧊 sober-mode
```

Use one artifact:

```text
SHAME_LOG.md
```

Keep the promise simple:

```text
Drunk Mode creates the mess.
Drunk Mode documents the shame.
Sober Mode cleans it up.
```

Do not overbuild the first version. The joke works because it is simple. The utility works because `SHAME_LOG.md` preserves the decision trail.
