---
layout: ../../../layouts/DocsLayout.astro
title: Maintain the store
description: Check recording hooks, verify objects, scan for sensitive data and rebuild the index when search results look incomplete.
---

# Maintain the store

Check recording hooks, verify objects, scan for sensitive data and rebuild the index when search results look incomplete.

## `agit doctor`

Start with the hook and store checks if a session is missing. Ask for the last hook error to investigate a failed capture.

```sh
agit doctor
```

```sh
agit doctor --last-hook-error
```

<details>
<summary>Watch agit doctor in action</summary>
<video aria-label="agit doctor demonstration" controls playsinline preload="none" poster="/films/doctor.jpg" src="/vhs/doctor.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/doctor.vtt">
</video>
<p><strong>Transcript</strong> — Run doctor to check the recording hooks and the health of your store.</p>
</details>

## `agit fsck`

Check references and stored objects without modifying them. Save the diagnostics before attempting repairs.

```sh
agit fsck
```

<details>
<summary>Watch agit fsck in action</summary>
<video aria-label="agit fsck demonstration" controls playsinline preload="none" poster="/films/fsck.jpg" src="/vhs/fsck.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/fsck.vtt">
</video>
<p><strong>Transcript</strong> — Verify the stored objects and references without changing them.</p>
</details>

## `agit gc`

Remove unreachable objects and stale temporary files. The default grace period is two hours. Back up the store first. The optional `--prune-before` flag also deletes older session references.

```sh
agit gc
```

<details>
<summary>Watch agit gc in action</summary>
<video aria-label="agit gc demonstration" controls playsinline preload="none" poster="/films/gc.jpg" src="/vhs/gc.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/gc.vtt">
</video>
<p><strong>Transcript</strong> — Garbage collection can remove unreachable objects. Check what would be lost before proceeding.</p>
</details>

## `agit privacy scan`

Review scan findings before an export or push. A clean report cannot rule out every secret. Check prompts and captured files yourself.

```sh
agit privacy scan
```

<details>
<summary>Watch agit privacy scan in action</summary>
<video aria-label="agit privacy scan demonstration" controls playsinline preload="none" poster="/films/privacy.jpg" src="/vhs/privacy.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/privacy.vtt">
</video>
<p><strong>Transcript</strong> — Scan your recorded history for sensitive data before you share it.</p>
</details>

## `agit reindex`

Rebuild the SQLite index from the object store if searches omit known steps. This cannot recover missing objects.

```sh
agit reindex
```

<details>
<summary>Watch agit reindex in action</summary>
<video aria-label="agit reindex demonstration" controls playsinline preload="none" poster="/films/reindex.jpg" src="/vhs/reindex.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/reindex.vtt">
</video>
<p><strong>Transcript</strong> — Rebuild the search index from stored objects if results look incomplete.</p>
</details>
