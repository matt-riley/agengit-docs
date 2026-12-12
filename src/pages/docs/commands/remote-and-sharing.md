---
layout: ../../../layouts/DocsLayout.astro
title: Share history
description: Back up history to an S3-compatible remote or move a bundle between machines. Check for sensitive material before either operation.
---

# Share history

Back up history to an S3-compatible remote or move a bundle between machines. Check for sensitive material before either operation.

## `agit push`

Configure a named destination in `.agit/config.json` using the [remote example](https://github.com/matt-riley/agengit#remote-sync). Keep credentials in environment variables. Push checks store integrity and can block plaintext uploads if the scan finds sensitive data.

```sh
agit push
```

<details>
<summary>Watch agit push in action</summary>
<video aria-label="agit push demonstration" controls playsinline preload="none" poster="/films/push.jpg" src="/vhs/push.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/push.vtt">
</video>
<p><strong>Transcript</strong> — Push uploads recorded history to your configured remote. Review sensitive data first.</p>
</details>

## `agit pull`

Fetch stored history from your configured remote. If you have several destinations, add `--remote` followed by the remote name. Check the sessions after syncing.

```sh
agit pull
```

<details>
<summary>Watch agit pull in action</summary>
<video aria-label="agit pull demonstration" controls playsinline preload="none" poster="/films/pull.jpg" src="/vhs/pull.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/pull.vtt">
</video>
<p><strong>Transcript</strong> — Pull downloads history from the remote into your local store.</p>
</details>

## `agit export`

Write a portable directory containing session references and reachable objects. Review the [bundle contents](/docs/format) before sending it anywhere.

```sh
agit export dist/bundle
```

<details>
<summary>Watch agit export in action</summary>
<video aria-label="agit export demonstration" controls playsinline preload="none" poster="/films/export.jpg" src="/vhs/export.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/export.vtt">
</video>
<p><strong>Transcript</strong> — Export writes a portable bundle. Review its contents before sharing it.</p>
</details>

## `agit import`

Read an exported bundle from disk. Run `agit sessions` afterwards to find the imported conversation.

```sh
agit import dist/bundle
```

<details>
<summary>Watch agit import in action</summary>
<video aria-label="agit import demonstration" controls playsinline preload="none" poster="/films/import.jpg" src="/vhs/import.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/import.vtt">
</video>
<p><strong>Transcript</strong> — Import reads a bundle back into a local store.</p>
</details>
