---
title: Mac and Linux
description: The permissions to give on macOS, the packages and limits on Linux, and what differs from Windows.
---

Nemos has the same apps on all three systems, but Windows is the best tested. On Mac, shortcuts, dictation into other apps and computer control are recent and have had little testing: [tell us what breaks](https://github.com/nemos-suite/nemos-desktop/issues/new/choose).

## What works where

| | Mac | Linux (X11) | Linux (Wayland) |
|---|---|---|---|
| Record a meeting | Yes | Yes | Yes |
| Shortcuts from other apps | Yes | Yes | No |
| Dictate into another app | With the Accessibility permission | Yes | Limited: the shortcut only works in Nemos |
| Show where to click, focus reminder | Yes | Yes | No |
| System dictation | Yes | No | No |

On Wayland, open an X11 session if you need the shortcuts everywhere.

## Record a meeting

### Mac

The first time you record, macOS asks for two permissions: the **microphone** and **recording the computer's audio**. Accept both. Nemos doesn't film anything.

If you refused:

1. Open **System Settings > Privacy & Security**.
2. Turn Nemos on under **Microphone**, then under **Screen & System Audio Recording**.
3. Start recording again.

From macOS 13 to 14.1, macOS asks for screen recording instead. Before macOS 13, only your microphone is recorded.

### Linux

Nemos uses `pulseaudio-utils`, installed with the Ubuntu and Debian package, and compatible with PipeWire. If it's missing:

```sh
sudo apt install pulseaudio-utils
```

It records the microphone and sound output chosen in your system's settings.

## Dictate and click in other apps

On Mac, turn Nemos on in **System Settings > Privacy & Security > Accessibility**. Without it, dictated text goes to the clipboard.

## Start Nemos at login

- **Mac**: System Settings > General > Login Items > **+** > Nemos Desktop.
- **Linux**: add `Nemos --tray` to your startup applications.
