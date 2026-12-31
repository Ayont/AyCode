<p align="center"><a href="https://aycode.ai/"><img src=".github/readme/astral/horizon.jpg" width="100%" alt="AyCode — a blue horizon with a single point of light"></a></p>

<p align="center"><b>English</b> &nbsp;·&nbsp; <a href="README.de.md">Deutsch</a></p>

<h1 align="center">One workspace for your coding agents</h1>

<p align="center">Give Claude Code a bug to trace, ask Codex to review the patch and follow both from the same desktop app. AyCode works with the provider accounts you already use.</p>

<p align="center"><a href="https://aycode.ai/download/"><strong>Download AyCode ↗</strong></a> &nbsp;·&nbsp; <a href="https://aycode.ai/docs/">Documentation</a> &nbsp;·&nbsp; <a href="https://github.com/Ayont/AyCode/releases/latest">Latest release</a> &nbsp;·&nbsp; <a href="https://github.com/Ayont/AyCode/discussions">Discussions</a></p>

<a href="https://aycode.ai/features/"><picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/astral/workspace-en-dark.webp">
  <img src=".github/readme/astral/workspace-en-light.webp" width="100%" alt="AyCode desktop with named agents on the left and a new chat set to a project, branch and model">
</picture></a>

<p align="center"><sub>If AyCode helped you ship something, click <strong>★ Star</strong> at the top of this page to help others find it.</sub></p>

## From a bug report to a reviewed fix

1. **Open a project.** Choose a folder or Git repository, turn on Coding Mode and connect [a provider](https://aycode.ai/docs/providers/). Claude Code, Codex, Gemini CLI, Grok and OpenCode can work side by side.
2. **Give each agent a job.** An *Ayling* is an agent you can name and give standing instructions. Let Volt reproduce the bug in a separate worktree while Koral checks the existing tests.
3. **Review the work.** Inspect the diff, approve commands and run the tests. Share the chat by link or QR code and choose a teammate’s role when they join.

Try this as a first message in an unfamiliar repository.

> Trace one user action from the interface to the code that handles it. Show me the relevant files, the test that covers it and one edge case worth checking. Leave the files unchanged.

<p align="center">
  <a href="https://aycode.ai/features/parallel-agents/"><img width="32%" src=".github/readme/astral/parallel-agents-en.jpg" alt="Parallel agents"></a>
  <a href="https://aycode.ai/features/second-brain/"><img width="32%" src=".github/readme/astral/second-brain-en.jpg" alt="Second brain"></a>
  <a href="https://aycode.ai/features/phone-and-watch/"><img width="32%" src=".github/readme/astral/phone-and-watch-en.jpg" alt="Phone and watch"></a>
</p>

## Keep the context with the work

- **[Project memory](https://aycode.ai/docs/brain/)** — Connect an Obsidian vault and bring a design decision or a meeting note into the next chat.
- **[Canvas](https://aycode.ai/docs/canvas/)** — Open documents and previews beside the conversation. With HyperFrames Desktop connected, send video edits to Framey.
- **[Team sessions](https://aycode.ai/features/team-sessions/)** — Invite someone into the conversation. Turn a message into a task and check the draft before you create it.
- **[Mobile companion](https://aycode.ai/docs/phone/)** — Pair your computer to follow a running task or answer an approval request from your phone or watch.

## Install

| Platform | What to download |
| --- | --- |
| macOS · Apple silicon | [Disk image](https://aycode.ai/download/#dl-mac) · Open the DMG and drag AyCode to Applications. |
| Windows 10 / 11 · x64 | [Installer or portable ZIP](https://aycode.ai/download/#dl-windows) · The installer does not yet carry a Windows signing certificate. SmartScreen may warn and Smart App Control may block it. |
| Linux · x86-64 · beta | [AppImage or Debian package](https://aycode.ai/download/#dl-linux) · Make the AppImage executable or install the DEB. |
| iPhone and Apple Watch | [TestFlight](https://testflight.apple.com/join/b5zYjCHJ) · A paired computer must be reachable. |
| Android | [Android release](https://github.com/Ayont/AyCode/releases/tag/v9.2.1) · The APK ships separately from desktop updates. |

[Installation guide](https://aycode.ai/docs/install/) · [Release history](https://github.com/Ayont/AyCode/releases) · [What’s new in 9.2.4](https://github.com/Ayont/AyCode/releases/tag/v9.2.4)

## Accounts, privacy and updates

**What does it cost?** You can start with the free desktop app. Your AI provider bills usage under your own plan or API key. See [AyCode plans](https://aycode.ai/pricing/) for optional services.

**Where does the code go?** Your tools run in the environment you select. A remote model receives the prompt and any code or notes sent with it. Review the provider and permissions for each chat. [Privacy policy](https://aycode.ai/privacy/)

**What’s in this repository?** This is the public home for installers, release notes and updates. The application source is private. The desktop updater verifies the signature on `SHA256SUMS` and checks the downloaded file against it.

<p align="center"><a href="https://github.com/Ayont/AyCode/issues/new/choose">Report a bug</a> &nbsp;·&nbsp; <a href="SECURITY.md">Security contact</a> &nbsp;·&nbsp; <a href="https://aycode.ai/teams/">For teams</a> &nbsp;·&nbsp; <a href="https://aycode.ai/imprint/">Imprint</a></p>
