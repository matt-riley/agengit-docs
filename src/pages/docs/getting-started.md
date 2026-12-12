---
layout: ../../layouts/DocsLayout.astro
title: Install AgenGit
description: Install the agit CLI with Homebrew or a release archive on macOS and Linux. Check your version and set up your first recording.
---

# Install AgenGit

The command is called `agit`. If you use Homebrew on macOS or Linux, one command installs it.

## Install

### Homebrew

```sh
brew install matt-riley/tools/agit
```

## Check your installation

```sh
agit version
```

You should see the installed version. Recording starts only after you configure an agent. [Make your first recording](/docs/first-recording).

## Install without Homebrew

### Pre-built binaries

Choose a [release archive](https://github.com/matt-riley/agengit/releases) for your processor and operating system. Run `uname -m` if you’re unsure.

- Apple silicon — `agit-aarch64-macos.tar.gz`
- Intel Mac — `agit-x86_64-macos.tar.gz`
- Linux ARM64 — `agit-aarch64-linux.tar.gz`
- Linux x86-64 — `agit-x86_64-linux.tar.gz`

For example, on Apple silicon, open the download directory and run these commands.

```sh
tar -xzf agit-aarch64-macos.tar.gz
./agit version
```

Move the extracted executable into a directory on your PATH.

### Building from source

With Zig 0.16.0 installed, build the CLI from the [source repository](https://github.com/matt-riley/agengit).

```sh
git clone https://github.com/matt-riley/agengit
cd agengit
zig build -Doptimize=ReleaseSafe
./zig-out/bin/agit version
```

## Quick start

[Set up recording](/docs/first-recording) in a test repository, then [trace a change](/docs/trace-a-change) from a prompt to the resulting edit.

## Supported integrations

Claude Code, Codex CLI, Gemini CLI, GitHub Copilot CLI and Pi can all record sessions. See [setup](/docs/commands/setup) for how they connect.

## What gets recorded?

A step can include prompts, replies, tool activity and file snapshots. [Check the storage guide](/docs/storage) before you capture private work.
