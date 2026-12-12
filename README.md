<div align="center">

# 🎬 ShotAI Bot Templates

**5 battle-tested Orca bot templates for local [ShotAI](https://www.shotai.io) MCP video libraries.**  
Search B-Roll, verify frames visually, audit indexing hygiene, and hand off NLE roughcuts — **1-step setup script, 15 built-in prompt recipes, 100% local-first, zero secrets committed**.

[![Open in Orca](https://img.shields.io/badge/Open%20in%20Orca-Install%20Plugin-0ea5e9?style=for-the-badge)](orca://plugins/abu-shotai.shotai-bot-templates?catalog=community)
[![Orca Directory](https://img.shields.io/badge/Orca%20Directory-Community%20Catalog-6366f1?style=for-the-badge)](https://orca.dev/plugins/abu-shotai/shotai-bot-templates)

[![Orca Plugin](https://img.shields.io/badge/Orca%20Plugin-sandboxed--ui-38bdf8?style=flat-square)](https://github.com/abu-ShotAI/shotai-bot-templates/blob/main/orca-plugin.json)
[![ShotAI MCP](https://img.shields.io/badge/ShotAI%20MCP-v1.2.0%20SSE-22c55e?style=flat-square)](https://www.shotai.io/en/docs/mcp)
[![Capabilities](https://img.shields.io/badge/Capabilities-0%20Permissions-f59e0b?style=flat-square)](#-security--shotai-v120-guardrails)
[![Tests](https://img.shields.io/badge/Orca%20Tests-4%2F4%20Passing-a855f7?style=flat-square)](#local-development--verification)

[Quick Start](#-quick-start-60-seconds) · [Real Deliverables](#-real-end-to-end-deliverables) · [5 Real Use Cases](docs/USE_CASES.md) · [Orca Directory](https://orca.dev/plugins/abu-shotai/shotai-bot-templates) · [HD Promo Video](https://github.com/abu-ShotAI/shotai-bot-templates/releases)

<br />

![ShotAI Bot Templates Demo Preview](docs/media/demo-preview.gif)

<sub>▶ Watch the full 1280×720 HD promo video & 5 per-bot clips on the <a href="https://github.com/abu-ShotAI/shotai-bot-templates/releases">GitHub Releases page</a>.</sub>

</div>

---

## Why This Plugin?

Connecting an AI agent directly to a local video library sounds simple until you hit real-world failure modes: high-score semantic false positives, unrequested multi-gigabyte exports, leaked bearer tokens, or ShotAI's single-SSE-client `HTTP 500` crash.

| Pain Point | Raw Manual / Generic Prompt | With **ShotAI Bot Templates** |
| :--- | :--- | :--- |
| **B-Roll accuracy** | Semantic search returns wrong lighting or wrong folder | Enforces `list_collections` lock + `analyze_visual` frame QA |
| **Accidental exports** | Agent calls `export_shots` without asking | Strictly read-only by default; exports only after explicit approval |
| **ShotAI 1.2 SSE limit** | Global MCP config causes `HTTP 500` on 2nd client | Generates isolated per-bot `.mcp.json` (`~/.orca/bots/<slug>/`) |
| **Secret hygiene** | Easy to commit live `Bearer` tokens to Git | Always emits `YOUR_SHOTAI_AUTH_TOKEN` placeholder + `chmod 600` reminder |
| **Plugin trust** | Heavy extensions request shell/network/fs permissions | `sandboxed-ui` with **zero runtime capabilities** (`capabilities: []`) |

---

## 🎯 5 Practical Bot Templates

Each template generates 6 synchronized artifacts in the sidebar: an interactive **1-Step Setup** script (`setup-<slug>.sh`), 3 tailored daily **Prompt Recipes** (`<slug>-prompts.md`), `orca bot create --offer`, `SOUL.md`, `MEMORY.md` (pre-filled with your default collection, target NLE, and export directory), and sanitized `.mcp.json`.  
See **[docs/USE_CASES.md](docs/USE_CASES.md)** for full copyable prompts, tool chains, and expected outputs.

| Priority | Template | Practical Case Study | ShotAI MCP Tool Chain |
| :---: | :--- | :--- | :--- |
| **P0** | **`shot-scout`**<br/>*Shot Scout* | **Travel & Brand B-Roll Finder** — Lock to `City & Lifestyle`, rewrite vague briefs, verify frames via `analyze_visual`, export only on approval | `list_collections` → `search_shots` → `analyze_visual` → `export_shots` |
| **P0** | **`library-curator`**<br/>*Library Curator* | **Weekly Footage Audit** — Strictly read-only digest of collection counts, shot distribution, and unindexed/uncategorized alerts | `list_collections` → `list_videos` → `get_video` → `get_video_shots` |
| **P1** | **`roughcut-assembler`**<br/>*Roughcut Assembler* | **Script-to-Timeline NLE Handoff** — Break a 30s brand script into deduped beats and prepare FCP7 XML (`fcpxml`) for Premiere / Resolve / FCPX | `list_collections` → `search_shots` → `filter_shots` → `analyze_visual` → `export_shots` |
| **P1** | **`shot-qa-reviewer`**<br/>*Shot QA Reviewer* | **Visual Compliance & Delivery QA** — Batch-flag motion blur, watermarks, or off-brand lighting and auto-suggest clean replacement shots | `list_videos` → `get_video_shots` → `analyze_visual` → `search_shots` |
| **P2** | **`social-remix-producer`**<br/>*Social Remix Producer* | **Short-Form Montage Planning** — Duration-filtered (`1.5s–3.5s`) Probe-mode cut list before any local Remotion / FFmpeg render | `list_collections` → `search_shots` → `filter_shots` → `analyze_visual` |

---

## 📦 Real End-to-End Deliverables

Every workflow below was run live against a local **1,288-video / 19-collection** ShotAI MCP library. Click any deliverable file to inspect the full artifact:

| Workflow | Real Output Highlight (Captured Live) | Full Deliverable File |
| :--- | :--- | :--- |
| **1. Shot Scout** | Caught a semantic false positive: index summary claimed *"low-angle"*, `analyze_visual` verified **high-angle night overhead** before export | [`examples/01-shot-scout/broll-shortlist.md`](examples/01-shot-scout/broll-shortlist.md) |
| **2. Library Curator** | Audited **19 collections / 1,288 unique videos** read-only; verified `0` uncategorized and `0` unindexed clips | [`examples/02-library-curator/library-audit-report.md`](examples/02-library-curator/library-audit-report.md) |
| **3. Roughcut Assembler** | Built a deduped 4-beat **30s brand timeline** (Hook / Product / Lifestyle / CTA) as standard **FCP7 XML (`xmeml v4`)** at 30 fps | [`examples/03-roughcut-assembler/brand-30s-roughcut.xml`](examples/03-roughcut-assembler/brand-30s-roughcut.xml) |
| **4. Shot QA Reviewer** | Issued **1 Pass / 1 Review / 1 Reject** — flagged both third-party brand logos + ad text and a summary-vs-frame mismatch | [`examples/04-shot-qa-reviewer/visual-qa-report.md`](examples/04-shot-qa-reviewer/visual-qa-report.md) |
| **5. Social Remix Producer** | Filtered `1.5s–3.5s` wildlife clips into a machine-readable **15.00s EDL JSON** (4 shots = 11.28s + 3.72s title card) | [`examples/05-social-remix-producer/nature-15s-montage.edl.json`](examples/05-social-remix-producer/nature-15s-montage.edl.json) |

<details>
<summary><strong>🔍 Preview: Live FCP7 XML Roughcut &amp; 15s Social Remix EDL JSON</strong></summary>

```xml
<!-- examples/03-roughcut-assembler/brand-30s-roughcut.xml (excerpt) -->
<clipitem id="beat-01-hook">
  <name>Hook_Paris_Skyline_Drone</name>
  <duration>120</duration>
  <start>0</start><end>120</end>
  <in>6840</in><out>6960</out>
  <comments>shotId=9d26f1dd-661f-42c3-a2a3-66e434e88c8a | src=00:03:48:00-00:03:52:00</comments>
</clipitem>
```

```json
// examples/05-social-remix-producer/nature-15s-montage.edl.json (excerpt)
{
  "fps": 25,
  "targetDuration": 15.0,
  "renderApproved": false,
  "events": [
    { "index": 1, "shotId": "d3eb472d-4791-4435-b684-844f548e090a", "visual": "Swarm of butterflies in motion", "timeline": [0.0, 2.8] },
    { "index": 4, "shotId": "d26aefaa-a8db-4e13-b3a1-7c75c359bb3d", "visual": "Black panther sprinting through trees", "timeline": [8.08, 11.28] },
    { "index": 5, "type": "title_card", "text": "Follow the tracks.", "timeline": [11.28, 15.0] }
  ]
}
```

</details>

---

## 🧩 Architecture

![Local-First Architecture](docs/media/architecture.svg)

---

## ⚡ Quick Start (60 Seconds)

### 1. Install the plugin in Orca

Click **[Open in Orca](orca://plugins/abu-shotai.shotai-bot-templates?catalog=community)** (or browse the [Orca Plugin Directory](https://orca.dev/plugins/abu-shotai/shotai-bot-templates)), or install via CLI:

```sh
orca plugin install https://github.com/abu-ShotAI/shotai-bot-templates
```

Open the **ShotAI Bots** panel in Orca's sidebar, pick a template (we recommend starting with **Shot Scout**), and set your workspace defaults: **Bot Name**, **Agent Runtime** (`copilot`, `claude`, `codex`, or `hermes`), **Default Collection**, **Preferred Export / NLE**, **ShotAI MCP SSE URL**, and **Default Export Dir**.

### 2. Create the bot & run the 1-Step Setup script

1. Run the command in the **Create CLI** tab inside an Orca bot chat to create `~/.orca/bots/<bot-slug>/`.
2. In the **1-Step Setup** tab, click **Save Setup Script** (`setup-<bot-slug>.sh`) and run it:

```sh
bash setup-shot-scout.sh
```

The interactive script writes `SOUL.md` and `MEMORY.md`, prompts securely for your local ShotAI token (hidden input from **ShotAI → Settings → About → External Agents**), serializes `.mcp.json` safely, and locks permissions with `chmod 600`.

<details>
<summary><strong>Prefer manual file placement?</strong></summary>

You can also export each file individually from the **SOUL.md**, **MEMORY.md**, and **.mcp.json** tabs into `~/.orca/bots/<bot-slug>/`:

```text
~/.orca/bots/shot-scout/
├── SOUL.md      # Workflow guardrails & visual QA rules
├── MEMORY.md    # Workspace defaults (collection, NLE, export dir)
└── .mcp.json    # Sanitized local ShotAI SSE config (chmod 600)
```

</details>

### 3. Run daily workflows from the Prompts tab

Open the **Prompts** tab anytime to copy or save (`<bot-slug>-prompts.md`) 3 reusable prompt recipes already pre-filled with your collection, NLE format, and export folder. Start read-only with: `"List all my ShotAI collections."`

<details>
<summary><strong>📸 View the Orca sidebar panel screenshot</strong></summary>
<br />
<p align="center">
  <img src="docs/media/panel-english.png" alt="ShotAI Bot Templates Orca Sidebar Panel" width="420" />
</p>
</details>

---

## 🔒 Security & ShotAI v1.2.0 Guardrails

- **Zero plugin capabilities**: Declared as `sandboxed-ui` with `"capabilities": []` in `orca-plugin.json`. The plugin cannot read your filesystem, run shell commands, or access your network.
- **Single-SSE-client isolation**: ShotAI Desktop v1.2.0 supports **one active local SSE client at a time** (a second concurrent client triggers `HTTP 500`). Putting `.mcp.json` inside each bot's own folder—rather than globally—prevents accidental collisions.
- **NLE export awareness**: Generated prompts explicitly remind users that ShotAI FCP7 XML (`fcpxml`) exports video cuts without audio tracks and defaults to 30 fps.

## 🧭 When NOT to Use This

- You do not use [ShotAI Desktop](https://www.shotai.io) with its local MCP server enabled (`127.0.0.1:23817/sse`).
- You need multi-user cloud DAM indexing or concurrent remote MCP clients (ShotAI v1.2.0 MCP is local single-client SSE).
- You want a plugin that automatically modifies your `~/.orca/bots/` files without review — this plugin intentionally stays zero-capability and exports files only via your explicit `Save…` dialog.

---

## Local Development & Verification

```sh
orca plugin validate .
orca plugin test .
orca plugin check .
orca plugin dev watch .
```

Generate the catalog entry for `stablyai/orca-plugins`:

```sh
orca plugin release-entry . --json
```

## Contributing & Resources

- **[docs/USE_CASES.md](docs/USE_CASES.md)** — Detailed walkthroughs & copyable prompts for all 5 bot templates.
- **[docs/LAUNCH_KIT.md](docs/LAUNCH_KIT.md)** — Ready-to-post launch copy for X/Twitter, Reddit, and Chinese creator communities, plus GitHub Social Preview instructions (`docs/media/social-preview.png`).
- Issues and PRs for new ShotAI MCP workflows (e.g., documentary logging, multi-cam sync prep, localization QA) are welcome!


