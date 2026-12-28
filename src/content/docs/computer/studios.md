---
title: Choose the creators and plugins
description: Turn on or off what Nemos can do, web search, mock-ups, documents, spreadsheets, presentations and computer control.
---

**Settings > Creators and plugins** has one switch for each thing Nemos can do. They're all on at first; turn off the ones you don't use.

**Creators** make files:

| Creator | What it does |
|---|---|
| **Mock-ups** | Makes pages and screens you can [try in the chat](../../chat/documents/#try-a-mock-up) |
| **Documents** | Writes Word and Markdown files |
| **Spreadsheets** | Makes Excel files, with formulas |
| **Presentations** | Makes PowerPoint slides |

**Plugins** look things up or act outside Nemos:

| Plugin | What it does |
|---|---|
| **Web search** | Searches online and reads pages |
| **Computer control** | [Acts on your computer](../control/): apps, files, screen, keyboard and terminal |

The switches apply to Nemos and to all your agents. Turning one off keeps your files and settings.

## Make a studio

A studio is a mini-app of your own, made with the **Mock-ups** creator:

1. In Chat, ask for example "make me a converter from quotes to hours".
2. Try it under the answer, and ask for changes.
3. Click **Keep as an artifact**: it stays in the left bar and can be installed as an app.

To change how Nemos itself looks, see [Change the look](../../start/appearance/).

## Ask for something that's off

If your request needs a creator or plugin you turned off, a **Turned off in your settings** card appears in the conversation. Click **Turn on** to use it, or **Cancel** to leave it off. Nemos never turns anything back on without your go-ahead.

## Web search

Ask "find the manual for washing machine X": Nemos searches, reads the pages and answers with the links. It doesn't ask first.

To change the search engine, click **Set up** next to **Web search**:

- **Google (through Gemini)**, the one chosen at first, needs a Gemini key.
- **DuckDuckGo** needs no key.
- **Brave Search** needs a `BRAVE_API_KEY=…` line in [`MES_CLES.txt`](../../data/files/).
