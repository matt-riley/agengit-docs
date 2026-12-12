---
layout: ../../../layouts/DocsLayout.astro
title: Search and analysis
description: Start with a path, a phrase or a line of code. Use the recorded evidence to find the conversation that led to the edit.
---

# Search and analysis

Start with a path, a phrase or a line of code. Use the recorded evidence to find the conversation that led to the edit.

## `agit recall`

Filter by file or query to find earlier decisions. [Trace a change](/docs/trace-a-change) follows one result through to a diff.

```sh
agit recall --path src/main.zig
```

```sh
agit recall "refactoring network requests"
```

<details>
<summary>Watch agit recall in action</summary>
<video aria-label="agit recall demonstration" controls playsinline preload="none" poster="/films/recall.jpg" src="/vhs/recall.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/recall.vtt">
</video>
<p><strong>Transcript</strong> — Pass a file path to recall to find the steps that touched it.</p>
</details>

## `agit grep`

Look for matching text in recorded messages, tool activity and file content. Use a distinctive function name or error message to narrow the results.

```sh
agit grep factorial
```

<details>
<summary>Watch agit grep in action</summary>
<video aria-label="agit grep demonstration" controls playsinline preload="none" poster="/films/grep.jpg" src="/vhs/grep.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/grep.vtt">
</video>
<p><strong>Transcript</strong> — Search the recorded history for a phrase you remember from a prompt.</p>
</details>

## `agit blame`

Look up the recorded step associated with each line of a file. Renames and recreating a file can break the chain of attribution.

```sh
agit blame src/main.zig
```

<details>
<summary>Watch agit blame in action</summary>
<video aria-label="agit blame demonstration" controls playsinline preload="none" poster="/films/blame.jpg" src="/vhs/blame.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/blame.vtt">
</video>
<p><strong>Transcript</strong> — Pick a file to trace its lines back to recorded steps.</p>
</details>

## `agit eval`

Review evidence of verification in a session. A recorded test run tells you what was checked. Inspect the result and coverage before trusting the change.

```sh
agit eval
```

<details>
<summary>Watch agit eval in action</summary>
<video aria-label="agit eval demonstration" controls playsinline preload="none" poster="/films/eval.jpg" src="/vhs/eval.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/eval.vtt">
</video>
<p><strong>Transcript</strong> — Look for evidence of checks in a session. A passing check alone can’t prove the edit was right.</p>
</details>

## `agit stats`

Compare activity across files and tools. The most-changed paths use up to 500 steps by default. Rebuild the index if it has drifted.

```sh
agit stats
```

<details>
<summary>Watch agit stats in action</summary>
<video aria-label="agit stats demonstration" controls playsinline preload="none" poster="/films/stats.jpg" src="/vhs/stats.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/stats.vtt">
</video>
<p><strong>Transcript</strong> — Use stats to see which files and tools come up most often.</p>
</details>
