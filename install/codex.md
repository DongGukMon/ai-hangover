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
