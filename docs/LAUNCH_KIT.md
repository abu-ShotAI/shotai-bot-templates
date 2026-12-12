# Launch & Marketing Kit

Ready-to-use copy and checklist to promote `abu-ShotAI/shotai-bot-templates` across GitHub, X/Twitter, Reddit, and Chinese creator communities.

## 1. GitHub Repository Setup Checklist

1. **Social Preview Image** (Settings -> General -> Social preview -> Edit -> Upload):
   - Upload `docs/media/social-preview.png` (`1280x640`, < 200KB).
2. **About Sidebar**:
   - Description: `5 ready-to-use Orca bot templates for local ShotAI MCP video libraries — B-Roll search, library audit, roughcut XML, visual QA & social remix.`
   - Topics: `orca-plugin`, `shotai`, `mcp`, `video-editing`, `ai-agents`, `local-first`, `fcpxml`
3. **GitHub Release Video**:
   - Attach the HD 1280×720 promo video (`shotai-bot-templates-promo.mp4`) and 5 standalone template clips to the GitHub Release so visitors can watch/download them directly.

---

## 2. X / Twitter Launch Thread (English)

**Tweet 1 (Hook + Video)**:
> Stop manually scrubbing 100GB of local footage for B-Roll.
>
> I just open-sourced **ShotAI Bot Templates** — a zero-permission Orca sidebar plugin that spins up 5 specialized AI video-assistant bots connected to your local ShotAI MCP library.
>
> 🎬 Watch the 24s demo 👇
> 🔗 https://github.com/abu-ShotAI/shotai-bot-templates

**Tweet 2 (The 5 Workflows)**:
> What's inside:
> 1. **Shot Scout (P0)** — Semantic B-Roll search + frame-level visual QA
> 2. **Library Curator (P0)** — Read-only library audit & unindexed file alerts
> 3. **Roughcut Assembler (P1)** — Script -> deduped beats -> FCP7 XML handoff
> 4. **Shot QA Reviewer (P1)** — Flag logos, blur & lighting issues + replacements
> 5. **Social Remix Producer (P2)** — Duration-filtered montage planning

**Tweet 3 (Security & Local-First)**:
> Built for real local workflows:
> • `sandboxed-ui` with **0 runtime capabilities**
> • Sanitizes `.mcp.json` with `YOUR_SHOTAI_AUTH_TOKEN` (zero secrets committed)
> • Respects ShotAI v1.2's single-SSE-client limit via per-bot `.mcp.json` isolation
> • Never exports MP4/XML without explicit owner approval
>
> Install in 1 command:
> `orca plugin install https://github.com/abu-ShotAI/shotai-bot-templates`

---

## 3. Reddit Post (`r/videoediting` / `r/LocalLLaMA` / `r/mcp`)

**Title**:
`I built an open-source Orca plugin with 5 local-first AI bot templates for ShotAI MCP video libraries (B-Roll search, visual QA, FCP7 XML roughcuts)`

**Body**:
> If you organize local footage with ShotAI and use Orca bots (Copilot/Claude/Codex), setting up safe prompts and `.mcp.json` isolation every time gets repetitive—especially because ShotAI 1.2.0 only allows one active local SSE client at a time and you definitely don't want an agent blindly exporting gigabytes of clips.
>
> I packaged 5 tested workflows into a zero-capability `sandboxed-ui` Orca sidebar plugin:
> - **Shot Scout**: collection-locked semantic search + `analyze_visual` frame verification before export
> - **Library Curator**: strictly read-only library audit & unindexed asset digest
> - **Roughcut Assembler**: script-to-beat breakdown + deduplicated FCP7 XML handoff
> - **Shot QA Reviewer**: batch visual compliance checks (blur, logos, framing) + clean replacements
> - **Social Remix Producer**: Probe-mode short-form montage planning with duration filters
>
> Repo (MIT / open source): https://github.com/abu-ShotAI/shotai-bot-templates
> Feedback and workflow PRs are very welcome!

---

## 4. 小红书 / 微信公众号宣发文案（中文）

**标题候选**：
- 剪辑人效率起飞！用 1 个开源 Orca 插件，给本地 ShotAI 素材库配上 5 个 AI 剪辑助理
- 本地素材库再也不用肉眼翻了：开源 5 套 ShotAI MCP 专属 AI Bot 模板（附演示视频）

**正文要点**：
- 痛点：硬盘里几百 GB 本地视频素材，找 B-Roll、做粗剪、查水印模糊全靠手动翻，极其耗时。
- 方案：开源了 `shotai-bot-templates`（Orca 侧边栏插件），零权限沙箱运行，一键生成 5 个专职 Bot 的 `SOUL.md`、`MEMORY.md` 和隔离版 `.mcp.json`：
  1. **Shot Scout**：按合集锁定语义搜镜头 + 逐帧视觉复检，确认后再导出
  2. **Library Curator**：纯只读素材库体检，揪出未索引/未分类视频
  3. **Roughcut Assembler**：脚本拆镜头 + 去重 + 导出 FCP7 XML 直接进 Premiere/达芬奇/FCPX
  4. **Shot QA Reviewer**：批量视觉质检（模糊/穿帮 Logo/光线不符）+ 自动找替补镜头
  5. **Social Remix Producer**：按时长精准筛片段，先出 Probe 方案再渲染短视频混剪
- 亮点：全程本地 `127.0.0.1` 运行、不上传素材、不硬编码 Token、严格适配 ShotAI 1.2 单 SSE 客户端限制。
- 安装：`orca plugin install https://github.com/abu-ShotAI/shotai-bot-templates`
