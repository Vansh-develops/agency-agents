# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Repo Is

This repository is **not** an application — it is a curated library of AI agent
persona files. Each agent is a single Markdown file with YAML frontmatter that
defines a specialist persona (e.g., Frontend Developer, Reality Checker,
Reddit Community Builder). Roughly 144+ agents are grouped into 15 top-level
category directories.

The "build" is a conversion pipeline: scripts read these source `.md` files and
emit tool-specific formats (Cursor `.mdc`, Aider `CONVENTIONS.md`,
Antigravity/Gemini `SKILL.md`, OpenClaw `SOUL.md`+`AGENTS.md`, etc.) into
`integrations/<tool>/`. **Those generated outputs are gitignored** — only the
source agent files, scripts, and per-tool `README.md` files are committed.

## Common Commands

```bash
# Lint all agent files (validates frontmatter and structure)
./scripts/lint-agents.sh

# Lint specific files (matches the CI invocation on changed files)
./scripts/lint-agents.sh engineering/engineering-frontend-developer.md

# Regenerate all tool integration files into integrations/<tool>/
./scripts/convert.sh
./scripts/convert.sh --parallel              # faster, output order non-deterministic
./scripts/convert.sh --tool cursor           # one tool only

# Install converted agents into the user's tool config dirs
./scripts/install.sh                         # interactive, auto-detects installed tools
./scripts/install.sh --tool claude-code      # ~/.claude/agents/
./scripts/install.sh --no-interactive --tool all
```

CI runs `scripts/lint-agents.sh` against changed agent files on every PR (see
`.github/workflows/lint-agents.yml`). Errors fail the build; warnings do not.

## Agent File Anatomy

Every agent file lives in one of the category directories enumerated in
`AGENT_DIRS` inside `scripts/convert.sh` and `scripts/lint-agents.sh` — keep
those two lists in sync if adding a new category. File naming convention:
`<category>-<slug>.md` (e.g., `engineering-frontend-developer.md`).

Required YAML frontmatter fields (linter errors if missing):

- `name` — human-readable display name
- `description` — one-line specialty description
- `color` — named color or `#hex`; named colors get mapped to hex in
  `resolve_opencode_color()` in `convert.sh`

Optional frontmatter: `emoji`, `vibe`, `services` (list of external service
deps with `name`/`url`/`tier`).

The body is split into two semantic buckets that `convert.sh` uses to generate
OpenClaw `SOUL.md` vs `AGENTS.md`. The classifier matches case-insensitive `##`
header keywords — `identity`, `learning…memory`, `communication`, `style`,
`critical.rule`, `rules.you.must.follow` route to **SOUL** (persona); everything
else routes to **AGENTS** (operations). The linter warns if either bucket ends
up empty, so each agent should have headers in both groups.

Recommended sections (linter warns if absent): `Identity`, `Core Mission`,
`Critical Rules`. See `CONTRIBUTING.md` for the full template.

## Conversion Pipeline Architecture

`scripts/convert.sh` is the single source of truth for how source agents map to
each downstream tool. Per-tool converter functions (`convert_antigravity`,
`convert_gemini_cli`, `convert_opencode`, `convert_cursor`, `convert_openclaw`,
`convert_aider`, `convert_windsurf`, `convert_qwen`, `convert_kimi`) each read
frontmatter via `get_field` and body via `get_body`, then write to
`integrations/<tool>/`. Two tools (Aider, Windsurf) accumulate **all** agents
into a single output file; the rest emit one file or directory per agent.

When adding or modifying conversion logic:

- Frontmatter helpers (`get_field`, `get_body`) sit at the top of the script.
- Color normalization for OpenCode/etc. lives in `resolve_opencode_color()` —
  extend its case statement rather than special-casing inside converters.
- `slugify()` is the canonical name → kebab-case transform; reuse it.
- The OpenClaw split logic in `convert_openclaw()` and the keyword set in
  `lint-agents.sh::classify_header_target` must stay aligned, or agents will
  lint clean but convert empty.

`scripts/install.sh` consumes the `integrations/` output (except for
`claude-code` and `copilot`, which copy source `.md` files directly because
those tools read the native format).

## Working With Agents

- Most PRs are **a single new agent file** or edits to one existing agent.
  Bulk reformatting across many agents is explicitly called out in
  `CONTRIBUTING.md` as something maintainers will close — don't do sweeping
  rewrites without a prior discussion.
- Never commit anything under the gitignored `integrations/*` paths listed in
  `.gitignore` (per-agent generated dirs, `CONVENTIONS.md`, `.windsurfrules`,
  `gemini-extension.json`, etc.). The per-tool `README.md` files inside
  `integrations/<tool>/` *are* committed and excluded from gitignore via
  negation patterns.
- The README's agent count and division tables are maintained manually; when
  adding a new agent, update the relevant table in `README.md` so the catalog
  stays in sync.
- After editing any agent, run `./scripts/lint-agents.sh <file>` before
  committing. If you also touched conversion logic, run `./scripts/convert.sh`
  locally and verify the resulting files in `integrations/` look right (but
  don't commit them).

## Repository-Specific Conventions

- Agent voice is intentionally opinionated and personality-driven — see the
  "What Makes a Great Agent?" section in `CONTRIBUTING.md`. Generic "helpful
  assistant" phrasing is a review-rejection signal.
- `${variable}` templating syntax in agent bodies is supported for Qwen
  SubAgents; preserve it when editing.
- `strategy/` contains cross-agent playbooks/runbooks/coordination docs, not
  agents themselves — it's still in `AGENT_DIRS` so files there are linted but
  follow a different structure.
