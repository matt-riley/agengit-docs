---
layout: ../../layouts/DocsLayout.astro
title: What gets stored?
description: Understand local snapshots, prompts and tool calls. Find out what to check before recording, exporting or sharing agent history.
---

# What gets stored?

AgenGit writes history to a local `.agit/` directory. A recorded step can include a prompt, reply, tool calls, agent and session identifiers, and a snapshot of workspace files.

## Before you record

Keep the store out of Git. Review private files and prompts, including tool output that could contain credentials. Use `.agitignore` for file exclusions. A file exclusion cannot keep a secret out of a message that quotes it.

## Before you share

Remote sync is optional. Run a [privacy scan](/docs/commands/maintenance-and-health#agit-privacy-scan) and review the material yourself. Redaction can miss sensitive data. Treat bundles and remote copies with the same care as the local store.

## When you stop

Removing hooks stops future capture. Existing history and any copies you shared still need to be managed separately.
