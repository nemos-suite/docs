---
title: Back up and change computers
description: Put your meetings, memories, agents and settings in a single file, and restore them elsewhere.
---

Your data is only on your computer: if it breaks down, the data goes with it. Remember to make a backup from time to time.

## Back up

1. Open **Settings > Data and backup** and click **Back up**.
2. Tick **Include my keys and accesses** if you also want your API keys, your MCP servers, the connectors' passwords and your calendar's address.
3. Keep the `.zip` file somewhere other than this computer.

:::danger
With the keys, this file gives access to your accounts. Keep it in a private place and don't send it to anyone.
:::

## Restore

1. Install Nemos on the new computer. It can be a different system.
2. In **Settings > Data and backup**, click **Restore…** and choose the file.
3. Check the date and content shown, then confirm. Nemos restarts.

Settings, memories and agents are **replaced**. Meetings and conversations are **added** to the ones already there. The previous state is kept in the `sauvegardes` folder, for the last three restores.

## What isn't in it

Local models, logs, the controlled browser and your code tools' folders. Install them again on the new computer.
