---
layout: ../../../layouts/DocsLayout.astro
title: Observe and restore
description: Follow an active session, import an event stream or preview files from an earlier snapshot before writing to your working tree.
---

# Observe and restore

Follow an active session, import an event stream or preview files from an earlier snapshot before writing to your working tree.

## `agit observe`

Read a JSONL file in one pass. The experimental observer records its position under `.agit/observers/` to avoid processing the same events again.

```sh
agit observe --once jsonl --input observer.jsonl
```

<details>
<summary>Watch agit observe in action</summary>
<video aria-label="agit observe demonstration" controls playsinline preload="none" poster="/films/observe.jpg" src="/vhs/observe.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/observe.vtt">
</video>
<p><strong>Transcript</strong> — Read an existing event log with the experimental observer.</p>
</details>

## `agit watch`

Watch the local index for new steps while an agent works. Use `agit timeline` for a single report in a script.

```sh
agit watch
```

<details>
<summary>Watch agit watch in action</summary>
<video aria-label="agit watch demonstration" controls playsinline preload="none" poster="/films/watch.jpg" src="/vhs/watch.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/watch.vtt">
</video>
<p><strong>Transcript</strong> — Follow new steps as they arrive. Stop watching when you’ve seen enough.</p>
</details>

## `agit restore`

Save current work first. Preview the path with `--dry-run`. Remove that flag to write missing files. Existing files are skipped unless you explicitly request `--force`. Restoring the entire tree requires `--all`.

```sh
agit restore --dry-run abc123def -- src/main.zig
```

<details>
<summary>Watch agit restore in action</summary>
<video aria-label="agit restore demonstration" controls playsinline preload="none" poster="/films/restore.jpg" src="/vhs/restore.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/restore.vtt">
</video>
<p><strong>Transcript</strong> — Save your work first. Restore writes a recorded version of a file into your workspace.</p>
</details>
