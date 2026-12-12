# Library Curator Deliverable — Local ShotAI Library Audit Report

- **Workflow**: `library-curator` (P0 — Strictly Read-Only)
- **MCP Tool Chain Executed**: `list_collections` → `list_videos` → `get_statistics`
- **Write Operations Performed**: `0` (read-only audit)

## Executive Summary

| Metric | Value | Status |
| :--- | :---: | :---: |
| Total Collections | **19** | Healthy |
| Total Videos (`list_videos`) | **1,288** | Matches `get_statistics` |
| Unique `videoId` Count | **1,288** | 0 duplicates |
| Uncategorized Videos | **0** | Clean |
| Videos with `0` Indexed Shots | **0** | Fully segmented |
| Videos Missing Shot Metadata | **0** | Complete |

## Top 5 Collections by Video Count

| Rank | Collection | Video Count | Share of Library |
| :---: | :--- | :---: | :---: |
| 1 | `Shaoxing Homestay (Master)` | 566 | 43.9% |
| 2 | `Homestay — Guest Rooms` | 180 | 14.0% |
| 3 | `Homestay — Surroundings` | 153 | 11.9% |
| 4 | `Homestay — Experiences` | 141 | 10.9% |
| 5 | `Homestay — Common Areas` | 133 | 10.3% |

**Other Active Collections (14)**: `Advertisement Assets`, `Business & Technology`, `City & Lifestyle`, `FIFA Match`, `Nature & Wildlife`, `News`, `People & Emotions`, `Sports highlights`, `TV series`, `YouTube-Videos`, plus curated & benchmark collections.

## Recommended Maintenance Actions

- Library indexing hygiene is **100% healthy** (0 unindexed, 0 uncategorized).
- Optional: Schedule this bot via `orca automations` every Monday at 09:00 to catch newly ingested shoots that fail segmentation.
