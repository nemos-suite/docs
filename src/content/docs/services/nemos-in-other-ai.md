---
title: Nemos in other AI apps
description: Give Claude, Cursor or VS Code read-only access to your meetings.
---

Claude, Cursor, VS Code and other MCP-compatible apps can read and search your meetings. They can't change anything, and nothing is shared until you've added Nemos to them.

Open **Settings > Connectors > Use Nemos in other AI apps**: the text to copy is already filled in with the right paths.

## Claude Desktop

1. Copy the block shown by Nemos.
2. In Claude Desktop, open **Settings > Developer > Edit Config**.
3. Paste it into `claude_desktop_config.json`. If the file already contains `mcpServers`, only add the `nemos` entry.
4. Restart Claude.

## Claude Code

Copy the command shown and run it in a terminal.

## Cursor, VS Code and others

Point to the Nemos program, with the `--mcp` argument. This method works even when Nemos is closed.

:::note[On Mac]
Open Nemos once from the Finder before connecting it elsewhere, otherwise macOS stops it on first launch.
:::

## Over HTTP

For an app that can't start a program, tick **Let the other AI apps on this computer read your meetings over HTTP**. Nemos has to stay open, and the address only answers on your computer.

The copied configuration contains a token. Treat it like a password: any app that has it can read your meetings. **Renew the token** cuts off the old one.

## What can be read

The notes, summaries, tasks and transcripts of your meetings, and the list of your summary templates. Not your calendar, your conversations, your memory or your keys. Every read appears in the [activity](../../computer/permissions/#review-what-was-done).

:::caution
What the other app reads then goes to **its** AI, under its own rules.
:::
