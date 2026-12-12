---
layout: ../../layouts/DocsLayout.astro
title: Trace a change
description: Follow two prompts through a recorded upload session. Find the step hash, read the exchange and compare the actual edit with the reply.
---

# Trace a change

You asked for three retries. The code says five. Which request changed the limit?

This [staged session](/#session) uses excerpts from agit 1.26.2. In your repository, substitute your own file path and step hash. [Record a session](/docs/first-recording) first if your history is empty.

## 01 / Find the step

```sh
agit recall --path upload.js
```

Two prompts touched this file. The most recent appears first.

```text
1c6f3f7cf4a5  Give flaky uploads two more attempts.
2f350f777a2d  Set the retry limit to three.
```

## 02 / Read the exchange

Use the first step hash to read the request alongside the recorded reply and file list.

```sh
agit show --files 1c6f3f7cf4a5
```

Codex replied “Set retries to 5.” The snapshot includes `upload.js`. Check the actual change before relying on the reply.

## 03 / Check the diff

```sh
agit diff 1c6f3f7cf4a5 -- upload.js
```

```diff
-export const retries = 3;
+export const retries = 5;
```

The second request accounts for the two extra retries. This comparison shows what changed between the step and its parent. Run your tests to find out whether that fixed the uploads.
