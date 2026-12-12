# ShotAI Bot Templates (Orca Plugin)

An Orca sidebar panel plugin (`sandboxed-ui`, zero external capabilities) that packages **5 ready-to-use Orca Bot templates** for [ShotAI](https://www.shotai.io) local MCP workflows.

## Included Templates

| Priority | Template ID | Default Name | Workflow |
| --- | --- | --- | --- |
| P0 | `shot-scout` | Shot Scout | B-Roll semantic search + `analyze_visual` verification + owner-confirmed export |
| P0 | `library-curator` | Library Curator | Read-only library audit & daily/weekly ingest digest |
| P1 | `roughcut-assembler` | Roughcut Assembler | Script/Brief to NLE rough-cut timeline (FCPXML / FCP7 XML / OTIO / EDL) |
| P1 | `shot-qa-reviewer` | Shot QA Reviewer | Batch visual QA with `analyze_visual` + replacement shot suggestions |
| P2 | `social-remix-producer` | Social Remix Producer | Probe-mode social montage planning + local Remotion/FFmpeg handoff |

## What the Panel Generates

For any template, customize the bot name, underlying agent (`copilot`, `claude`, `codex`, `hermes`), and local ShotAI SSE endpoint, then preview or save:

1. `orca bot create --offer ...` CLI command
2. Complete `SOUL.md` (collection-scoped search, query rewriting, `analyze_visual` check, read-only default, single-SSE-client guard)
3. Initial `MEMORY.md`
4. Sanitized `.mcp.json` using `Bearer YOUR_SHOTAI_AUTH_TOKEN` (no secrets included)

## Local Development & Verification

```sh
orca plugin validate .
orca plugin test .
orca plugin check .
orca plugin dev watch .
```

## Publish to GitHub / Orca Plugin Catalog

1. Initialize Git, commit, and push to a public GitHub repository (e.g. `abu-ShotAI/shotai-bot-templates`) with topic `orca-plugin`.
2. Tag the release: `git tag v0.1.0 && git push --tags`.
3. Generate the catalog entry for `stablyai/orca-plugins`:

```sh
orca plugin release-entry . --json
```

