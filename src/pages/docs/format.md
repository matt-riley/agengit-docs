---
layout: ../../layouts/DocsLayout.astro
title: Data formats
description: Read the CLI JSON envelope, understand per-line attribution and see which files travel with an exported AgenGit session bundle.
---

# Data formats

## Per-line attribution

`agit blame` associates lines with recorded steps. Blame v1 uses a content-addressed mapping. Model information appears only where available. Renaming a file or deleting and recreating it can interrupt attribution.

## Portable bundles

An [export](/docs/commands/remote-and-sharing#agit-export) carries the selected session references and the objects needed to read them. Inspect the directory before sharing.

```text
bundle/
  manifest.json
  objects/
  refs/sessions/
  privacy-report.json
```

The privacy report is optional. Check sensitive data even if there’s no report.

## CLI JSON v1

For commands supporting `--json`, check the schema version before reading the command-specific data. This example shows the envelope with the payload omitted.

```json
{
  "schema_version": "cli-json-v1",
  "command": "status",
  "data": {}
}
```

Read the [JSON reference](https://github.com/matt-riley/agengit/blob/main/docs/format/cli-json-v1.md) for diagnostic codes and payload details.
