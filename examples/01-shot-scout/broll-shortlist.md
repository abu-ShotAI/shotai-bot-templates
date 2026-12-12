# Shot Scout Deliverable — B-Roll Shortlist & Visual QA

- **Workflow**: `shot-scout` (P0)
- **Target Collection**: `City & Lifestyle` (resolved from 19 local ShotAI collections)
- **MCP Tool Chain Executed**: `list_collections` → `search_shots` → `analyze_visual`
- **Export Status**: `Read-only` (awaiting explicit owner confirmation before calling `export_shots`)

## Verified B-Roll Shortlist

| Rank | Shot ID | Source Timecode (s) | Duration | Visual QA Verdict (`analyze_visual`) | Action |
| :---: | :--- | :---: | :---: | :--- | :---: |
| 1 | `688bf1ce-08ff-4f98-a263-d4c7f5ba52f3` | `63.00 → 64.84` | `1.84 s` | **Mismatch Caught**: Search summary claimed *"low-angle"*, but `analyze_visual` verified a **high-angle night overhead** of skyscrapers & street. Usable as night cityscape, do not label as low-angle. | Confirm before export |
| 2 | `2cbc72bc-3a8d-4ecf-97a3-b4cd6f4099ae` | `150.76 → 152.44` | `1.68 s` | **Verified Overhead**: Bright top-down composition with a central circular structure framed by dense towers. Overhead framing confirmed; central structure is not clearly an intersection. | Ready for export |
| 3 | `f0aac8af-1dd4-4711-8529-4707530ffe54` | `146.00 → 147.52` | `1.52 s` | *Not visually verified (search summary: curved intersection with truck & traffic).* | Optional check |

## Why This Matters

Without `analyze_visual`, Shot #1 would have been miscategorized as a low-angle shot based solely on its semantic index summary. The `shot-scout` guardrail catches the mismatch before any files are exported.

## Next Step (Owner Confirmation Required)

Reply with:
> `Export shots 1 and 2 as MP4 to ~/Exports/city-broll/`
