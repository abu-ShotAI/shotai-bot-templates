# Practical Use Cases for All 5 ShotAI Bot Templates

Every template in **ShotAI Bot Templates** is built around a concrete local video production bottleneck and mapped strictly to ShotAI's local MCP v1.2.0 toolset (`http://127.0.0.1:23817/sse`).

---

## 1. Shot Scout (`shot-scout`, P0) — B-Roll Finder for Travel & Brand Edits

**Problem**: Semantic search alone often returns high-score false positives (wrong lighting, cluttered background, or footage pulled from the wrong project folder).

**Copyable Prompt**:
> In my `City & Lifestyle` collection, find 3 golden-hour drone opening shots and 3 close-up street details. Visually verify every candidate frame before exporting anything.

**ShotAI MCP Chain**:
`list_collections` -> `search_shots` -> `analyze_visual` -> `export_shots` (only after owner confirmation) -> `get_task_status`

**Expected Bot Output**:
- Locks search strictly to the resolved `collectionId` for `City & Lifestyle`.
- Rewrites the brief into descriptive visual queries (camera angle, lighting, movement).
- Runs `analyze_visual` on top candidates and flags any framing/lighting mismatches.
- Presents a structured table (`shot_id`, video title, timecode, duration, visual QA verdict) and waits for your explicit `"Export"` approval before calling `export_shots`.

---

## 2. Library Curator (`library-curator`, P0) — Weekly Footage Audit & Indexing Hygiene

**Problem**: Local footage libraries grow fast across shoots and downloads; unindexed videos or uncategorized clips silently disappear from search results.

**Copyable Prompt**:
> Audit my local ShotAI library. Summarize collection counts, shot distribution, and flag any uncategorized or unindexed videos without exporting or modifying files.

**ShotAI MCP Chain**:
`list_collections` -> `list_videos` -> `get_video` -> `get_video_shots`

**Expected Bot Output**:
- Strictly read-only (no `export_shots`, no shell writes).
- Executive summary: total collections, total videos, indexed vs. unindexed count.
- Actionable hygiene checklist: collections with 0 shots, oversized videos missing shot segmentation, and suggested cleanup priorities.
- Ideal to pair with a weekly Orca Automation (`orca automations`) digest.

---

## 3. Roughcut Assembler (`roughcut-assembler`, P1) — Script-to-Timeline NLE Handoff

**Problem**: Turning a 30–60 second voiceover script into an initial Premiere Pro / DaVinci Resolve / Final Cut Pro assembly takes hours of manual scrubbing and deduplication.

**Copyable Prompt**:
> Turn this 30s brand script into a 6-beat roughcut using only `Advertisement Assets` and `City & Lifestyle`. Deduplicate repeated angles, then prepare an FCP7 XML timeline for my review.

**ShotAI MCP Chain**:
`list_collections` -> `search_shots` -> `filter_shots` -> `analyze_visual` -> `export_shots` (`mode: "fcpxml"`) -> `get_task_status`

**Expected Bot Output**:
- Breaks the script into numbered beats with target duration and visual intent.
- Assigns a primary pick + backup pick per beat, avoiding duplicate shots from the same angle.
- Reminds you before export that ShotAI FCP7 XML (`fcpxml`) exports video cuts only (no audio tracks) and defaults to 30 fps.

---

## 4. Shot QA Reviewer (`shot-qa-reviewer`, P1) — Visual Compliance & Delivery QA

**Problem**: Client brand commercials and sports highlight reels frequently fail late review because of unintentional watermarks, competitor logos, motion blur, or wrong aspect orientation.

**Copyable Prompt**:
> Review all candidate shots in `Advertisement Assets` and `Sports highlights`. Flag any motion blur, visible third-party logos, or off-brand lighting, and suggest clean replacement shots.

**ShotAI MCP Chain**:
`list_videos` -> `get_video_shots` -> `analyze_visual` -> `search_shots`

**Expected Bot Output**:
- Issues a clear **Pass / Review / Reject** verdict for every candidate shot with exact timestamps and failure reasons.
- Automatically searches for clean replacement shots matching the rejected beat's framing and duration.
- Keeps QA strictly non-destructive unless you explicitly request an export of the approved list.

---

## 5. Social Remix Producer (`social-remix-producer`, P2) — Short-Form Montage Planning

**Problem**: Fast-paced Reels/Shorts/TikTok montages need rapid shot discovery that respects duration budgets and pacing without triggering heavy renders prematurely.

**Copyable Prompt**:
> Plan a 20-second high-energy `Nature & Wildlife` + `Sports highlights` vertical montage (1.5s–3.5s per clip). Run Probe-mode shot selection first and wait for my approval before any render.

**ShotAI MCP Chain**:
`list_collections` -> `search_shots` -> `filter_shots` -> `analyze_visual` -> `export_shots` (optional, after approval) -> local FFmpeg / Remotion render

**Expected Bot Output**:
- Uses `filter_shots` (`minDuration` / `maxDuration`) to enforce snappy short-form pacing.
- Outputs a beat-by-beat EDL/JSON plan (clip order, in/out points, pacing rhythm, transition notes).
- Never triggers `export_shots` or local rendering until you approve the cut list.
