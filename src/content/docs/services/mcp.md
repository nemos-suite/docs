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

## Choose what goes ahead without asking you

Open the server in **Settings > Connectors**: each tool, and each group of tools, has its own level.

| Level | What Nemos does |
|---|---|
| **Always allow** | Uses the tool without asking, even right after reading outside content |
| **Ask, except with full access** | Shows you the call first, unless you gave full access in [the permissions](../../computer/permissions/) |
| **Always ask** | Shows you the call first, every time |
| **Block** | Never uses the tool |

Until you choose, a tool its server declares as **Search and read** is used right away, and Nemos asks once per tool after reading outside content, such as a web page or an attached file.

:::caution[Always allow is at your own risk]
A page or an e-mail can hide instructions meant for the AI. With **Always allow** on a tool that changes or deletes things, nothing stops them from being followed.
:::

:::caution
A server started by a command runs with your rights. Only add servers you trust.
:::

Keys go into `MES_CLES.txt`, on your computer. A local server stops after 10 minutes without a call.
