---
title: Create an agent
description: Give an agent a role, a folder, skills and permissions, starting from an example or a Claude agent.
---

An agent runs a project: it has its own soul, folder and sessions. You can have one for your accounts, one for a client, one for your website.

1. In the left bar, on the **Agents** tab, click **Add a project agent**.
2. Start from an example or a blank page.
3. Give it a name and a **soul**: its character, its role, how it works, what it never does.
4. If you need to, add a project folder, [skills](../skills/), a model and a limit on calls per day.
5. Click **Save**, then start a chat, a meeting or a code session with it.

The soul does the job of the `SOUL.md` of other assistants. Keep it short and concrete:

```text
You are my accounting assistant. You answer in figures, with no detours.
You always cite the document an amount comes from.
You never give tax advice: you send me to my accountant.
```

## Ready-made examples

- **Clipboard assistant**: summarises, corrects or translates what you just copied.
- **Downloads tidy-up**: suggests a plan and applies it when you confirm.
- **Reply to the message on screen**: reads the open message and writes a reply.
- **Meeting prep**: brings you up to date before an appointment, from your notes.
- **Priorities and focus**: pulls three priorities out of your jumbled list.

The ones that read your screen or your files need [computer control](../../computer/control/). Searching the web is a separate permission, **Web search**, on the agent's page.

## Call it

You choose on its page: a button in Chat, a keyword at the start of a sentence, or a keyboard shortcut when Nemos is in front.

## Import from Claude

**Add a project agent** also reads Claude Code agents (`~/.claude/agents`) and claude.ai projects, from the `projects.json` file in your data export. A project's documents become skills.

## Its limits

An agent never has more rights than Nemos. If you turn a permission off in the settings, all your agents lose it at once.
