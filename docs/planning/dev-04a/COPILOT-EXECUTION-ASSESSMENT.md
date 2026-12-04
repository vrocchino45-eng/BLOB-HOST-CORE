# Copilot execution and context assessment

## Observed environment

- `code --status` reported the currently open `BLOB-HOST-CORE` original checkout, not the DEV-04A candidate: 8,953 workspace files. It listed JSON, Markdown, MJS, PNG, log, JavaScript and Python as the largest file types. This is a discovery/indexing proxy, not a token count or a measure of the candidate's active context.
- The open project and the qualified candidate are on C:. The VS Code executable is 1.148.0. `code --list-extensions --show-versions` listed five unique extensions; see `EXTENSION-AUDIT.json`.
- The running environment included the Microsoft Copilot SDK native `copilot-runtime.exe` (about 778 MiB working set in one snapshot), an OpenAI Codex extension process (about 141 MiB), a Code extension-host process (about 299 MiB), a Code agent host process (about 201 MiB), and a Code window process (about 1.22 GiB). These are time-sensitive process snapshots, not isolated extension costs or a controlled baseline. Other VS Code windows/processes were also present.
- Current session/context token consumption, context-window utilization, indexing cost per file, and model-side Copilot overhead were not available from `code --status` or the inspected process metrics. No tokens-per-task comparison was performed.

## Likely cost sources versus demonstrated causes

**Demonstrated:** the open workspace is large (8,953 files); previous candidate inventory counted over 10,000 filesystem entries at a different candidate revision; repeated reconstruction of historical state and broad file discovery can increase local I/O and context-selection work; Vite builds take roughly 52–61 seconds in the recorded runs. The active source, dependency tree and evidence store are on SSD-backed C:, while E: is an HDD.

**Not demonstrated:** that repository size caused the measured Copilot runtime memory; that extension updates would reduce token use; that extension-host CPU/memory is the bottleneck; that build time caused slow AI responses; or that any model, agent configuration, or tool update would improve results.

The user profile contains several on-disk versions of the Codex extension and audio companion. The installed-profile listing shows Codex `26.51123.101703`, while a running subprocess loaded `26.51120.50957`. This stale-process/version mismatch is observational only; no extension was reloaded or removed. No GitHub Copilot or GitHub Copilot Chat extension appeared in the current `code --list-extensions` output. The separately running Microsoft Copilot SDK native runtime is not evidence that the GitHub Copilot extension is installed.

## Safe workflow proposals

1. Use the existing coordination bridge and current-source index as the first entrypoint; read only task-relevant files and exact evidence manifests.
2. Keep broad archive evidence out of the active editor workspace; retrieve only hash-indexed items on demand after Director approval.
3. Build a dedicated BLOB VS Code profile only as a reversible experiment. Compare extension-host and process memory, task completion time, file discovery, and session token usage if the product exposes it. Do not change global settings or disable extensions in this audit.
4. Use bounded terminal output, targeted file reads, and committed machine-readable indexes instead of repeatedly scanning all historical trees.
5. Record model/tool/session IDs and task scope in future comparisons; do not attribute token reductions to version changes without paired evidence.

## Decision

No workspace, extension, agent configuration, global setting, or Copilot setting was modified. Current context efficiency is **unmeasured**; file count and process memory are separate proxies. No context or resource improvement is claimed.
