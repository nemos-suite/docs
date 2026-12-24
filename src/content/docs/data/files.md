---
title: Where your files are
description: The location of Nemos's notes, settings, keys and logs on Windows, macOS and Linux.
---

| System | Data folder |
|---|---|
| Windows | `%APPDATA%\Nemos` |
| macOS | `~/Library/Application Support/Nemos/data` |
| Linux | `~/.local/share/nemos/data` |

## What's in it

Some names are in French, whatever the language you chose.

| File or folder | Content |
|---|---|
| `reunions` | Your meeting notes, one folder per note |
| `sessions` | Your archived conversations |
| `MES_CLES.txt` | Your keys, passwords and webhook addresses |
| `dictionnaire.json` | Your words to recognise and text shortcuts |
| `modeles-synthese.json` | Your summary templates |
| `focus.json` | Your focus sessions |
| `whisper` | The local transcription engine and models |
| `nemos.log` | The log, useful to [report a problem](../../help/troubleshooting/#report-a-problem) |

:::danger
Never share `MES_CLES.txt`. Nobody needs it to help you.
:::

## Move your notes

**Settings > Data and backup > Your notes folder > Browse…** lets you choose another folder and can move the existing notes there. If that folder disappears, for example because a drive is unplugged, new notes go to the default one in the meantime.

## Free up space

**Disk space > Calculate the space used**, in the same place, shows how much each category takes up. Local models are usually the heaviest.
