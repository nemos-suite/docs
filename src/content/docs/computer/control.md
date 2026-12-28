---
title: Let Nemos act on your computer
description: Set up or turn off computer control, and see what Nemos can do, open, search, download, tidy up, print, click.
---

Computer control is on at first, and Nemos asks for your go-ahead before every action. To set it up, open **Settings > Creators and plugins** and click **Set up** next to **Computer control**:

1. Keep **Ask every time** to begin with.
2. Untick what you don't want it to do.
3. Under **Advanced: sites, folders and apps**, add the ones Nemos is allowed to use. It only opens and prints files from those folders, and only clicks in those apps.

:::caution[Reading asks nothing]
When your request needs it, Nemos reads the active window, the clipboard and the allowed folders without asking you. What it reads goes to the AI you use.
:::

To turn everything off, use the **Computer control** switch in **Settings > Creators and plugins**. If you had already turned it off, it stays off after an update.

## What you can ask

| Request | What Nemos does |
|---|---|
| "Open the spreadsheet" | Opens an app from your list, a folder, a file or a website |
| "Download this PDF" | Saves it in `Documents\Nemos\Téléchargements`, 50 MB at most, never a program |
| "Print the invoice, two copies" | Goes through the app that opens that type of file |
| "Tidy up my downloads" | Shows the whole plan, then moves the files. The tidy-up can be undone |
| "Show me how to create a folder" | Circles the right button on screen and waits for you to click it yourself |
| "Convert these images to JPG" | Runs a command in the background, if you allowed it |

## The controlled browser

To fill in a form or go through several pages, Nemos opens a separate Chrome with an empty profile: none of your accounts or passwords are in it. You need Chrome or Edge on your computer.

If it has to sign in or pass a captcha, Nemos hands over to you and stops reading. Click **Done, go on** when you've finished.

Searching the web has [its own switch](../studios/#web-search) and works even when computer control is off.

Before going further, set [the permissions](../permissions/).
