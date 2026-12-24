---
title: Add skills
description: Create, import or install expertise that Nemos and your agents use when a request calls for it.
---

A skill is written expertise: SEO, proofreading, a brand's tone. Nemos uses it when your request calls for it, without you having to copy it out again.

## Create a skill

1. Open **Settings > Skills** and click **+ Ajouter un skill** ("Add a skill": this button isn't translated yet).
2. Give it a name, and say in one line **when** to use it. That line is what Nemos goes by.
3. Write the **instruction**: the expertise and the way of working.
4. Choose who can use it. Nothing ticked means every agent.

You can also start from a good answer: below the message, **→ Skill** turns it into a skill.

## Import the ones you already have

- **Import .md files** brings in skill files written for Claude.
- **Chercher dans Claude Code** ("Look in Claude Code") lists the ones in `~/.claude`. Nemos reads them without changing them.
- **Settings > App settings > Code** lets it read your other tools' skills where they are.

## Find more

The **Inspiration** tab suggests skills from the most starred GitHub repositories.

:::caution
Nemos hasn't checked these skills. Read each one before installing it: the AI will follow its text. Only the text is kept, no script is downloaded.
:::

## Correct one

If an answer follows a skill and you say "no, that's wrong", Nemos offers to correct the text, showing before and after. **Previous version** goes back.

## Skill or know-how?

| | Skill | Know-how |
|---|---|---|
| It is… | Expertise | A procedure to follow |
| Example | "SEO expert" | "Do my expense report" |
| Where | Settings > Skills | Settings > Profile & memory |
