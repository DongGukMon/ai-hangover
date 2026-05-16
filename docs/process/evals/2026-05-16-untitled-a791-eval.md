# Auto Verification Report
- Date: 2026-05-16
- Related Spec: N/A
- Related Plan: N/A

## Results
| Check | Status | Detail |
|-------|--------|--------|
| files-present | pass |  |
| drunk-mode-frontmatter-name | pass |  |
| sober-mode-frontmatter-name | pass |  |
| drunk-mode-triggers-mentioned | pass |  |
| sober-mode-triggers-mentioned | pass |  |
| skill-bodies-no-claude-tokens | pass |  |
| skill-bodies-no-codex-tokens | pass |  |
| skill-bodies-no-tool-markup | pass |  |
| drunk-mode-frontmatter-english-only | pass |  |
| sober-mode-frontmatter-english-only | pass |  |
| cross-ref-drunk-skill-points-at-shame-template | pass |  |
| cross-ref-sober-skill-mentions-shame-log | pass |  |
| cross-ref-sober-skill-points-at-sober-review-template | pass |  |
| cross-ref-claude-install-points-at-adapter | pass |  |
| cross-ref-codex-install-points-at-adapter | pass |  |
| shame-log-template-headings-present | pass |  |
| sober-review-template-headings-present | pass |  |
| readme-alcohol-metaphor-word | pass |  |
| readme-non-encouragement-clause | pass |  |
| readme-links-to-all-shipped-files | pass |  |
| ai-hangover-design-unchanged | pass |  |

## Summary
- Total: 21 checks
- Pass: 21
- Fail: 0

## Raw Output

### files-present
**Command:** `for f in README.md skills/drunk-mode/SKILL.md skills/drunk-mode/templates/SHAME_LOG.md skills/sober-mode/SKILL.md skills/sober-mode/templates/SOBER_REVIEW.md adapters/AGENTS.md.example adapters/CLAUDE.md.example install/claude-code.md install/codex.md; do test -s "$f" || { echo "MISSING OR EMPTY: $f"; exit 1; }; done`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### drunk-mode-frontmatter-name
**Command:** `grep -qE '^name: drunk-mode$' skills/drunk-mode/SKILL.md`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### sober-mode-frontmatter-name
**Command:** `grep -qE '^name: sober-mode$' skills/sober-mode/SKILL.md`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### drunk-mode-triggers-mentioned
**Command:** `count=$(grep -cE '/drunk-mode|Drunk Mode|drunk-mode' skills/drunk-mode/SKILL.md); [ "$count" -ge 3 ] || { echo "only $count trigger mentions in drunk-mode SKILL.md"; exit 1; }`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### sober-mode-triggers-mentioned
**Command:** `count=$(grep -cE '/sober-mode|Sober Mode|sober-mode' skills/sober-mode/SKILL.md); [ "$count" -ge 3 ] || { echo "only $count trigger mentions in sober-mode SKILL.md"; exit 1; }`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### skill-bodies-no-claude-tokens
**Command:** `if grep -nE 'CLAUDE\.md|~/\.claude|claude_desktop_config' skills/drunk-mode/SKILL.md skills/sober-mode/SKILL.md; then echo 'Claude-specific token in skill body'; exit 1; fi`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### skill-bodies-no-codex-tokens
**Command:** `if grep -nE 'codex\.toml|\.codex/|AGENTS\.md\b' skills/drunk-mode/SKILL.md skills/sober-mode/SKILL.md; then echo 'Codex-specific token in skill body'; exit 1; fi`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### skill-bodies-no-tool-markup
**Command:** `if grep -nE '<[[:space:]]*(tool|tools|tool_use|antml:)' skills/drunk-mode/SKILL.md skills/sober-mode/SKILL.md; then echo 'Tool markup in skill body'; exit 1; fi`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### drunk-mode-frontmatter-english-only
**Command:** `python3 -c "import sys; L=open('skills/drunk-mode/SKILL.md').read().splitlines(); ds=[k for k,line in enumerate(L) if line.strip()=='---']; sys.exit('no closed YAML frontmatter at top of drunk-mode SKILL.md' if len(ds)<2 or ds[0]!=0 else (1 if any(0xAC00<=ord(c)<=0xD7A3 for line in L[ds[0]:ds[1]+1] for c in line) else 0))"`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### sober-mode-frontmatter-english-only
**Command:** `python3 -c "import sys; L=open('skills/sober-mode/SKILL.md').read().splitlines(); ds=[k for k,line in enumerate(L) if line.strip()=='---']; sys.exit('no closed YAML frontmatter at top of sober-mode SKILL.md' if len(ds)<2 or ds[0]!=0 else (1 if any(0xAC00<=ord(c)<=0xD7A3 for line in L[ds[0]:ds[1]+1] for c in line) else 0))"`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### cross-ref-drunk-skill-points-at-shame-template
**Command:** `grep -qF 'templates/SHAME_LOG.md' skills/drunk-mode/SKILL.md`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### cross-ref-sober-skill-mentions-shame-log
**Command:** `grep -qF 'SHAME_LOG.md' skills/sober-mode/SKILL.md`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### cross-ref-sober-skill-points-at-sober-review-template
**Command:** `grep -qF 'templates/SOBER_REVIEW.md' skills/sober-mode/SKILL.md`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### cross-ref-claude-install-points-at-adapter
**Command:** `grep -qF 'adapters/CLAUDE.md.example' install/claude-code.md`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### cross-ref-codex-install-points-at-adapter
**Command:** `grep -qF 'adapters/AGENTS.md.example' install/codex.md`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### shame-log-template-headings-present
**Command:** `for h in 'Summary' 'Active Context' 'Questionable Decisions' 'Things I Did Not Verify' 'Names I Invented While Overconfident' 'Tests I Pretended Future Me Would Write' 'Final Confession'; do grep -qE "^##? +$h" skills/drunk-mode/templates/SHAME_LOG.md || { echo "SHAME_LOG template missing heading: $h"; exit 1; }; done`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### sober-review-template-headings-present
**Command:** `for h in 'Morning Assessment' 'What Survives' 'What Was Embarrassing' 'Reconstructed Risk Map' 'Required Fixes' 'Suggested Tests' 'Sober Rewrite' 'Ship Readiness'; do grep -qE "^##? +$h" skills/sober-mode/templates/SOBER_REVIEW.md || { echo "SOBER_REVIEW template missing heading: $h"; exit 1; }; done`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### readme-alcohol-metaphor-word
**Command:** `grep -qiE 'alcohol|drinking|metaphor|responsibly' README.md`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### readme-non-encouragement-clause
**Command:** `grep -qiE 'not encourage|not medical|should not|is not' README.md`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### readme-links-to-all-shipped-files
**Command:** `for p in skills/drunk-mode/SKILL.md skills/drunk-mode/templates/SHAME_LOG.md skills/sober-mode/SKILL.md skills/sober-mode/templates/SOBER_REVIEW.md adapters/AGENTS.md.example adapters/CLAUDE.md.example install/claude-code.md install/codex.md ai-hangover-design.md; do grep -qF "$p" README.md || { echo "README missing link: $p"; exit 1; }; done`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>

### ai-hangover-design-unchanged
**Command:** `actual=$(git hash-object ai-hangover-design.md); [ "$actual" = "7574bbc775065823f819e6e5fdf96b63a2fdb0bf" ] || { echo "ai-hangover-design.md hash mismatch: $actual"; exit 1; }`
**Exit code:** 0

<details>
<summary>stdout (truncated to 100 lines)</summary>

```

```

</details>

<details>
<summary>stderr (truncated to 50 lines)</summary>

```

```

</details>
