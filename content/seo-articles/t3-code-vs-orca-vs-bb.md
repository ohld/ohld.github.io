---
slug: t3-code-vs-orca-vs-bb
lang: en
title: T3 Code vs Orca vs bb: which one to pick for Claude Code and Codex
description: T3 Code, Orca or bb? A verdict for each use case, the main complaints about each one, and when to choose bots such as Multica, Paperclip or Hermes.
seoTitle: T3 Code vs Orca vs bb: which one to pick
seoDescription: T3 Code, Orca and bb compared on user feedback and GitHub issues: phone and server use, several subscriptions, desktop support and what goes wrong.
publishedAt: 2026-12-28
updatedAt: 2026-12-28
readingTime: 4 min
tags: AI Agents, Claude Code, Codex, Orca, T3 Code
coverImage: /assets/articles/orca-t3-code-bb-multica-sravnenie/cover-en.webp
coverAlt: A woman’s face in the sky over a dark green BMW drifting with the plate CLAUDE CODE and the caption “New body. Same engine.”
sourceTelegramId: 0
primaryKeyword: t3 code vs orca
secondaryKeywords: orca vs t3 code; orca vs bb; bb vs t3 code
views: 0
forwards: 0
comments: 0
reactions: 0
---

T3 Code vs Orca comes down to how much you want the app to do. **Take T3 Code** for a thin window over your own Claude Code and Codex sessions, on a server and a phone. **Take Orca** for parallel tasks and bots that work without you. **Take bb** if you want to reshape the interface yourself. With one subscription and one task at a time, stay with the native apps.

All three sit on top of the coding agents you already pay for. I collected three months of feedback from [my Telegram chat](https://t.me/ohld_chat) (in Russian), Telegram channels and GitHub issues, and added my own experience.

## Which one fits your task?

| You want | Pick |
| --- | --- |
| One subscription, one task at a time | Native Claude Code or Codex app |
| Several subscriptions, a server, a phone, little magic | [T3 Code](https://github.com/pingdotgg/t3code) |
| Parallel worktrees, orchestration, bots with roles | [Orca](https://github.com/stablyai/orca) |
| An interface you can rewrite | [bb](https://github.com/get-bb/bb), on your own server |

If Orca is already installed, you don't need T3: Orca has worktrees, schedules and webhooks too.

| | T3 Code | Orca | bb |
| --- | --- | --- | --- |
| Several subscriptions | Yes, you switch by hand | Yes, optional auto-switch for Codex | Yes, a plugin switches them |
| Phone | iOS, Android | iOS, Android | iOS beta, Android alpha |
| Desktop | macOS, Windows, Linux | macOS, Windows, Linux | Apple Silicon Mac; Windows and Linux in alpha |
| Main complaint | Rough releases | Slow | Relay without end-to-end encryption |

## T3 Code: the thin option

You keep several accounts in one window and switch when a limit runs out. [Automatic switching is left out on purpose](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md). The server can live on a remote machine, with your laptop as a client. One chat member installed both and [kept T3 for its minimalism](https://t.me/ohld_chat/64497) (Russian).

**Downside:** releases can be rough. People reported dropped connections, and in a nightly build [a thread could open empty](https://github.com/pingdotgg/t3code/issues/27443) (fixed since). The version was still 0.1.x on 28 December 2026.

## Orca: the most in one app

Orca manages git worktrees and [runs tasks in parallel or in sequence](https://t.me/ohld_chat/65568) from one prompt (Russian). One member calls its remote mode [far better than the Codex one](https://t.me/ohld_chat/65441) (Russian).

**Downside:** one member calls it [slow](https://t.me/ohld_chat/65831), another [asks if it lags for others too](https://t.me/ohld_chat/65618), and [orchestration is not set up out of the box](https://t.me/ohld_chat/65542) (all in Russian). One member [left T3 for Orca](https://t.me/ohld_chat/66292); another finds Orca [overwhelming](https://t.me/ohld_chat/66296) and is happy with rex instead.

## bb: the app you can rewrite

Ask your agent to change the interface, and bb reloads it without a restart. Even agent providers are plugins, so you can plug in your own CLI.

**Downside:** the official bb Connect relay [can read your traffic](https://getbb.app/privacy). If someone breaks into it, they could send commands to your Mac. The [request for end-to-end encryption](https://github.com/get-bb/bb/issues/4436) has been open since September 2026. The workaround: run your own bb server on a VPS, attach the Mac to it, and close access with a VPN or mTLS certificates.

## Bots that work while you sleep

This is a different job: roles, schedules and webhooks instead of your own sessions.

- **Orca bots.** I moved mine from Multica on 29 November 2026. They handle Sentry alerts, review pull requests and run a weekly security check. Telegram connects straight from your machine. Every bot runs as your user, so it can reach your files and accounts.
- **[Multica](https://github.com/multica-ai/multica).** A task board with a Telegram bot per agent. After a couple of days I [saw activity but no progress](https://t.me/ohld_chat/65545) (Russian). It [does not pause when your limit runs out](https://github.com/multica-ai/multica/issues/9159). Define how you will measure usefulness first.
- **[Paperclip](https://github.com/paperclipai/paperclip).** An "AI company" with an org chart. Mine [turned into slop fast](https://t.me/danokhlopkov/1731) (Russian), and Claude subscription login [drops after about 8 hours](https://github.com/paperclipai/paperclip/issues/13725). I don't recommend it now.
- **[Hermes](https://github.com/NousResearch/hermes-agent) and [OpenClaw](https://github.com/openclaw/openclaw).** Personal assistants in Telegram. See my [Hermes VPS setup guide](/en/articles/hermes-agent-vps-telegram-setup/).

## Before you add more agents

Steve Yegge's advice, [shared in the chat](https://t.me/ohld_chat/65179) (Russian): get one agent working well before you start a swarm. To run it around the clock, read [how to set up an always-on agent server](/always-on-ai-agent-server-setup/). How I got there is in [The Bot Revolution](/en/blog/bot-revolution/).

Want fresh feedback on any of these tools? Connect the [chat MCP](https://mcp.okhlopkov.com) to Claude Code or Codex. Its page and the messages are in Russian, and your agent can translate them.
