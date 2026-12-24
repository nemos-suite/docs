---
title: Create the tasks
description: Pull the actions out of a meeting and create them in Notion, Todoist, Things, Linear or GitHub.
---

Nemos rereads the meeting and suggests the actions to take. You correct them, untick some, then it creates them in your tool.

1. Open the note and click the **Send to** icon.
2. Choose the service where the tasks should go.
3. Fix the titles, untick what you don't need, and fill in the fields only you know (team, repository…).
4. Click **Create the tasks**.

Each task goes out with its description, its due date and the name of the meeting.

## Compatible services

- **Notion**: in your connector's tasks database, linked to the same pages as the meeting when a field allows it.
- **Todoist**: with your personal token.
- **Things**: on Mac only, in the inbox.
- **Linear, GitHub, Asana…**: any connected [MCP server](../../services/mcp/) that can create a task or an issue.
- **Webhook**: to pass them on to n8n, Make or Zapier.

:::note
If a service doesn't respond for a task, check there before sending it again: it may have been created. Confirmed tasks are never sent twice.
:::

You can also ask in Chat: "Create the tasks from my meeting with Marc."
