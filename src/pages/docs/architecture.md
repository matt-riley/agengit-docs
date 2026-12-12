---
layout: ../../layouts/DocsLayout.astro
title: Architecture
description: Follow a coding agent turn from hook events to a stored step. Understand snapshots, session references and the rebuildable index.
---

# Architecture

A coding agent emits events as it works. The recorder captures those events, then links the completed step to a snapshot of the workspace.

## From prompt to step

Claude Code, Codex CLI and Gemini CLI use hooks. GitHub Copilot CLI and Pi use recorder extensions. The events available differ by agent. A step records the agent origin, session and turn identifiers, available messages and tool calls. Model attribution depends on what the integration supplies.

## Snapshot boundaries

By default the recorder skips Git and AgenGit internals, common build and dependency directories, symlinks, binary files, common secret filenames and files over 16 MiB.

Add exact paths, directory prefixes ending in a slash or single-star patterns to `.agitignore`. Tune capture and redaction in `.agit/config.json`. See [what gets stored](/docs/storage) before working with sensitive repositories.

## Where history lives

- `.agit/objects/` holds content-addressed blobs, trees and steps. Identical content can share a BLAKE3 address.
- `.agit/refs/sessions/` points to the latest step in each session.
- `.agit/tmp/` holds pending captures. A fresh file can belong to an active turn.
- `.agit/log/hook-error.log` records hook errors.
- `.agit/index.db` is a SQLite index for fast queries.

If the index falls behind, [rebuild it](/docs/commands/maintenance-and-health#agit-reindex) from the objects. Back up the objects and references together.
