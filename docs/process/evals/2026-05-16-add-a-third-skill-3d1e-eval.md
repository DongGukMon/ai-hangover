# Auto Verification Report
- Date: 2026-05-17
- Related Spec: N/A
- Related Plan: N/A

## Results
| Check | Status | Detail |
|-------|--------|--------|
| skill-files-exist-and-valid | pass |  |
| readme-and-docs-surface-updated | pass |  |
| install-guides-updated | pass |  |
| design-doc-updated-child-skills-unchanged | pass |  |

## Summary
- Total: 4 checks
- Pass: 4
- Fail: 0

## Raw Output

### skill-files-exist-and-valid
**Command:** `test -f skills/hangover-cycle/SKILL.md && test -f skills/hangover-cycle/templates/HANGOVER_INSIGHTS.md && grep -q 'name: hangover-cycle' skills/hangover-cycle/SKILL.md && grep -q 'must not activate implicitly' skills/hangover-cycle/SKILL.md && grep -q 'continue' skills/hangover-cycle/SKILL.md && grep -q 'early-exit' skills/hangover-cycle/SKILL.md && grep -q 'stop' skills/hangover-cycle/SKILL.md && echo OK`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```
OK
```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### readme-and-docs-surface-updated
**Command:** `test $(grep -c 'hangover-cycle' README.md) -ge 3 && test $(grep -c 'feature-flag-sdk' README.md) -ge 1 && grep -q 'hangover-cycle' adapters/CLAUDE.md.example && grep -q 'hangover-cycle' adapters/AGENTS.md.example && test $(grep -c 'two opt-in creative-state skills' adapters/CLAUDE.md.example) -eq 0 && test $(grep -c 'two opt-in creative-state skills' adapters/AGENTS.md.example) -eq 0 && echo OK`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```
OK
```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### install-guides-updated
**Command:** `test $(grep -c 'hangover-cycle' install/claude-code.md) -ge 2 && test $(grep -c 'hangover-cycle' install/codex.md) -ge 2 && echo OK`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```
OK
```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### design-doc-updated-child-skills-unchanged
**Command:** `grep -q 'three explicit modes' ai-hangover-design.md && grep -q 'hangover-cycle' ai-hangover-design.md && test -z "$(git diff --name-only origin/main -- skills/drunk-mode skills/sober-mode)" && echo OK`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```
OK
```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```
fatal: bad revision 'origin/main'
```

</details>
