---
title: Where your data goes
description: What stays on your computer, what leaves it, where it goes, and how to avoid it, use by use.
---

Your notes, transcripts, conversations, memories, settings and keys are saved on your computer. Nemos has no server that receives them, and asks for no account.

What leaves is what you send to the AI and the services **you** chose.

| When you… | What leaves | Where it goes | To keep it home |
|---|---|---|---|
| **Dictate** | The sound of your voice | The transcription model | Whisper, or the system's dictation |
| **Record a meeting** | The audio, erased from your computer once transcribed | The transcription model | Whisper |
| **Improve your notes** | Your notes and the transcript | The LLM model | Ollama |
| **Chat** | Your question, your profile, your memories, your appointments for the next 7 days, excerpts of your notes | The LLM model | Ollama |
| **Show a window** | A capture of that window and your question | The LLM model | A local model that can read images |
| **Search the web** | The search. The pages it reads then go to the LLM model | The [search engine](../../computer/studios/#web-search) you chose | Turn off **Web search** in **Settings > Creators and plugins** |
| **Let Nemos read your computer** | The active window, the clipboard or files from the allowed folders, when your request needs them | The LLM model | Ollama, or turn off **Computer control** in **Settings > Creators and plugins** |
| **Call Nemos by its name** | The microphone's sound, as long as the window is open | An online speech recognition service | Leave the option unticked |
| **Connect your calendar** | Nothing, Nemos reads it | | |
| **Share a note** | What you chose | The connected service | Don't click **Send** |
| **Use an MCP server** | The tool's parameters. Its result then goes to the LLM model | The server you added | A local server and Ollama |
| **Give your opinion** (the faces in the right-hand panel) | Your message, your e-mail if you add it, and the version of Nemos | The Nemos team, by e-mail | Don't send the form |
| **Report a poor result** (the flag at the top of the apps) | Your message, the version of Nemos, your e-mail if you add it, and the conversation shown in the form | The Nemos team, by e-mail | Untick **Attach the conversation**, or delete parts of it |

Nemos also asks GitHub whether there is a new version, without saying anything about you. You can turn this off in **Settings > General > Updates**.

:::caution[The free Gemini key]
Google may use what you send with a free key, meeting audio included, to improve its products. For a confidential meeting, use a paid key or a local model.
:::

## See what was sent

- Below an answer, **What was sent** shows what the AI read.
- At the top of a note, a badge says which model transcribed it.
- **Settings > Data and backup > See the activity** lists the actions of the last 90 days.

## Go further

[Run everything at home](../../models/local/), step by step.
