---
title: Permissions and emergency stop
description: Choose what Nemos does without asking, keep it away from sites or apps, stop everything and review what it did.
---

## Stop everything

Press <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>. You can also click **Stop** in the orange banner, or say "stop Nemos".

On Linux with Wayland, this shortcut only works when the Nemos window is in front.

## Choose how much it asks

In **Settings > Creators and plugins > Computer control > Permissions** (click **Set up** next to Computer control). The choice applies to Nemos and to all your agents.

| Mode | What goes ahead without asking you |
|---|---|
| **Ask every time** | Only reading and searching |
| **Accept file edits** | Also anything that creates or changes files in the allowed folders |
| **Smart** | Everything except risky actions: deleting, sending, paying, publishing, signing in, installing, leaving the allowed folders |
| **Autonomous** | Everything, even after reading a web page |
| **Full access** | Everything, including commands and connected services. Only commands that destroy a disk, the system or your home folder are still confirmed |

:::danger[Autonomous and Full access]
A booby-trapped web page, e-mail or document can contain hidden instructions. In these two modes, nothing is asked before Nemos acts. Keep them for tasks you're watching.
:::

## Loosen it, case by case

When Nemos offers to open or download something, tick **Always allow** to stop confirming that action for that app, site or folder. The box doesn't exist for the keyboard, for printing, or for anything that comes from a web page. You can empty the list in the settings.

## Forbid for good

In **Never allowed**, write the sites, apps and folders Nemos must not touch: your bank, for example. This list takes priority over "Always allow".

## Review what was done

**Settings > Data and backup > See the activity** keeps 90 days of actions: what, by whom, on which target, and whether you had approved it. The content of messages and your keys aren't in it.
