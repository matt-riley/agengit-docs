---
layout: ../../layouts/DocsLayout.astro
title: First recording
description: Connect your coding agent to AgenGit, try a small change in a disposable Git repository and find the recorded prompt in your timeline.
---

# First recording

Start with a disposable Git repository containing a README. Pick one agent you already use — Claude Code, Codex CLI, Gemini CLI, GitHub Copilot CLI or Pi.

## 01 / Connect the recorder

[Review what gets stored](/docs/storage) before you begin. From the repository, run the following commands.

```sh
agit init
agit doctor
```

Setup finds supported tools on your PATH. It changes user-level agent settings or installs recorder extensions. Those changes can affect other sessions on your account.

## 02 / Ask for one edit

Open a fresh agent session in that repository. Ask it to add a line to the README describing the project. Wait for the turn to finish.

## 03 / Find the prompt

```sh
agit timeline
```

Look at the top row for your session and step hash. If it’s missing, check the [hook diagnostics](/docs/commands/maintenance-and-health#agit-doctor). To stop recording, [remove the hooks](/docs/commands/setup#agit-uninstall).
