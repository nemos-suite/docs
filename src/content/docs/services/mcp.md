---
title: Add an MCP server
description: Give Nemos new tools with an MCP server, local or online, or bring in the ones from Claude, ChatGPT and Vibe.
---

An MCP server gives Nemos tools: reading files, searching GitHub, querying a database. They are the same ones as in Claude or ChatGPT.

## Bring in the ones you already have

In **Settings > Connectors**, under **Custom**, choose **Import from another app**. Nemos reads the settings of Claude Desktop, Claude Code, ChatGPT (Codex's) and Mistral Vibe. Tick the servers to import: those apps' files aren't changed.

## Add one

In the same place, choose **External tool**, give it a name, then either:

- a **command** run on your computer, for example `npx` with these arguments:

  ```text
  -y @modelcontextprotocol/server-filesystem C:\Users\me\Documents
  ```

- or a **web address** (`https://…/mcp`), with its authentication header if needed.

**Add and test** starts the server and lists its tools.

## What goes ahead without asking you

- A tool its server declares as **read-only** is used right away. Untick **Read-only: without asking me** to make it ask.
- The others are offered to you with their parameters.
- When Nemos has just read outside content, such as a web page or an attached file, it asks for your agreement again, even for read-only tools.

:::caution
A server started by a command runs with your rights. Only add servers you trust.
:::

Keys go into `MES_CLES.txt`, on your computer. A local server stops after 10 minutes without a call.
