---
layout: ../../../layouts/DocsLayout.astro
title: Inspect history
description: Find a session, follow its steps and compare snapshots. Replace example hashes and session IDs with values from your own store.
---

# Inspect history

Find a session, follow its steps and compare snapshots. Replace example hashes and session IDs with values from your own store.

## `agit status`

Start here when you return to a repository. Check recent activity before choosing a session to inspect.

```sh
agit status
```

<details>
<summary>Watch agit status in action</summary>
<video aria-label="agit status demonstration" controls playsinline preload="none" poster="/films/status.jpg" src="/vhs/status.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/status.vtt">
</video>
<p><strong>Transcript</strong> — Status gives you a quick overview of recorded activity in this repository.</p>
</details>

## `agit timeline`

Read the latest steps across sessions, newest first. Copy the step hash next to the prompt you recognise.

```sh
agit timeline
```

<details>
<summary>Watch agit timeline in action</summary>
<video aria-label="agit timeline demonstration" controls playsinline preload="none" poster="/films/timeline.jpg" src="/vhs/timeline.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/timeline.vtt">
</video>
<p><strong>Transcript</strong> — Timeline puts the latest steps first. Pick a step hash to investigate.</p>
</details>

## `agit sessions`

Find a session identifier for a particular conversation. Keep the origin with the identifier if two agents used the same ID.

```sh
agit sessions
```

<details>
<summary>Watch agit sessions in action</summary>
<video aria-label="agit sessions demonstration" controls playsinline preload="none" poster="/films/sessions.jpg" src="/vhs/sessions.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/sessions.vtt">
</video>
<p><strong>Transcript</strong> — List the recorded sessions to find the conversation you want to revisit.</p>
</details>

## `agit log`

Read the steps in a single conversation. Supply a session ID to revisit an older one.

```sh
agit log
```

```sh
agit log codex/upload
```

<details>
<summary>Watch agit log in action</summary>
<video aria-label="agit log demonstration" controls playsinline preload="none" poster="/films/log.jpg" src="/vhs/log.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/log.vtt">
</video>
<p><strong>Transcript</strong> — Follow one session through its recorded steps with the log command.</p>
</details>

## `agit steps`

Get a session’s steps and diffs together in a single JSON response.

```sh
agit steps --json
```

## `agit show`

Inspect the prompt, reply and recorded tool calls. Add `--files` for the snapshot inventory or `--stat` for a summary of changes.

```sh
agit show abc123def
```

<details>
<summary>Watch agit show in action</summary>
<video aria-label="agit show demonstration" controls playsinline preload="none" poster="/films/show.jpg" src="/vhs/show.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/show.vtt">
</video>
<p><strong>Transcript</strong> — Use show to read the prompt, the reply and the tools recorded for a step.</p>
</details>

## `agit diff`

A single step hash compares the snapshot with its parent. Pass two step hashes for a wider comparison or use `--session` to review a whole conversation.

```sh
agit diff abc123def
```

```sh
agit diff --session codex/upload
```

<details>
<summary>Watch agit diff in action</summary>
<video aria-label="agit diff demonstration" controls playsinline preload="none" poster="/films/diff.jpg" src="/vhs/diff.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/diff.vtt">
</video>
<p><strong>Transcript</strong> — Compare a step with its parent to see exactly which lines changed.</p>
</details>

## `agit between`

Use Git revisions here. The range excludes the first revision and includes the second. Omit the second to use HEAD. This looks up steps by their captured commit.

```sh
agit between abc123def
```

```sh
agit between abc123def fed321cba
```

<details>
<summary>Watch agit between in action</summary>
<video aria-label="agit between demonstration" controls playsinline preload="none" poster="/films/between.jpg" src="/vhs/between.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/between.vtt">
</video>
<p><strong>Transcript</strong> — Start with two Git revisions to find the recorded steps between them.</p>
</details>

## `agit cat`

Read the stored object behind a hash. Treat the output as private, especially if it includes messages or file contents.

```sh
agit cat abc123def
```

<details>
<summary>Watch agit cat in action</summary>
<video aria-label="agit cat demonstration" controls playsinline preload="none" poster="/films/cat.jpg" src="/vhs/cat.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/cat.vtt">
</video>
<p><strong>Transcript</strong> — Use cat to inspect a stored object by its hash.</p>
</details>
