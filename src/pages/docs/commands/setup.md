---
layout: ../../../layouts/DocsLayout.astro
title: Connect your agents
description: Install hooks for supported coding agents, confirm the CLI version, add shell completions or remove the recorder.
---

# Connect your agents

Install hooks for supported coding agents, confirm the CLI version, add shell completions or remove the recorder.

## `agit init`

Run this from the repository you want to record. AgenGit discovers Claude Code, Codex CLI, Gemini CLI, GitHub Copilot CLI and Pi on your PATH. It installs hooks in user settings or writes recorder extensions. JSON settings get an `*.agit.bak` backup. If a configuration is malformed, inspect it before considering `--force`.

```sh
agit init
```

<details>
<summary>Watch agit init in action</summary>
<video aria-label="agit init demonstration" controls playsinline preload="none" poster="/films/init.jpg" src="/vhs/init.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/init.vtt">
</video>
<p><strong>Transcript</strong> — Start in your repository. Init finds supported coding agents and installs their recording hooks.</p>
</details>

## `agit uninstall`

Remove the recording hooks from your user configuration. Check the result with `agit doctor`. The existing store and remote copies remain.

```sh
agit uninstall
```

<details>
<summary>Watch agit uninstall in action</summary>
<video aria-label="agit uninstall demonstration" controls playsinline preload="none" poster="/films/uninstall.jpg" src="/vhs/uninstall.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/uninstall.vtt">
</video>
<p><strong>Transcript</strong> — Uninstall removes the recorder hooks. Your existing session history stays on disk.</p>
</details>

## `agit version`

Include the version alongside any bug report so someone else can reproduce the behaviour on the same build.

```sh
agit version
```

<details>
<summary>Watch agit version in action</summary>
<video aria-label="agit version demonstration" controls playsinline preload="none" poster="/films/version.jpg" src="/vhs/version.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/version.vtt">
</video>
<p><strong>Transcript</strong> — Check the version before reporting a bug. It tells you which build you’re running.</p>
</details>

## `agit completion`

Use the line for your shell. Add it to your shell startup file if you want completions in every new terminal.

```sh
source <(agit completion bash)
```

```sh
source <(agit completion zsh)
```

```sh
agit completion fish | source
```

<details>
<summary>Watch agit completion in action</summary>
<video aria-label="agit completion demonstration" controls playsinline preload="none" poster="/films/completion.jpg" src="/vhs/completion.mp4">
<track kind="captions" label="English" srclang="en" src="/vhs/completion.vtt">
</video>
<p><strong>Transcript</strong> — Generate completions for your shell so you can find commands as you type.</p>
</details>
