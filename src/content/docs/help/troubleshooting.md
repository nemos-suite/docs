---
title: Solve a problem
description: Blocked transcription, refused microphone, rejected key, limit reached, silent shortcut, how to fix common Nemos problems.
---

## Transcription is blocked

An orange banner gives the reason: limit reached, credit used up, key refused or service unreachable. **The audio is kept**, nothing is lost.

1. Click **Open AI settings** and fix the cause, or add another transcription model.
2. Click **Retry the failed chunks**.

The missing passages, marked "⚠ 2 min not transcribed", are replaced by their text. If it was a free limit, transcription also resumes by itself later.

## Nemos can't hear the other participants

- Open the arrow next to **Transcript** and watch the others' level while they speak.
- Check that the video call uses the sound output chosen in your system.
- On Mac, check [the permission to record system audio](../mac-and-linux/#record-a-meeting).

## Microphone refused

Allow the microphone for Nemos in your system's settings, then restart Nemos. If the microphone is very quiet, raise its input level in the sound settings.

## "My Gemini key is refused"

Create a key at [aistudio.google.com/apikey](https://aistudio.google.com/apikey), then click **Change the key** on the Gemini card, in **Settings > Artificial intelligence**.

## "Free limit reached"

The free offer is limited per minute and per day. Wait a little, or add a second model: Nemos will switch to it by itself. See [Model lists](../../models/lists/).

## "No model available"

No AI is connected for this use. Follow [Choose your AI](../../start/choose-your-ai/).

## A shortcut no longer responds

Wait a minute, Nemos restarts its keyboard watch. Otherwise, quit it completely (right-click the icon near the clock) and start it again. On Wayland, shortcuts only work in the Nemos window.

## The keyboard becomes slow

Quit Nemos from the icon near the clock, then report it: that's not normal.

## The controlled browser doesn't open

It needs Chrome or Edge. Install one of them.

## An answer is way off

Look at **What was sent**, below the answer. You'll see whether the AI had the right meeting and the right memories. **Redo with…** tries another model.

## Report a problem

[Open an issue on GitHub](https://github.com/nemos-suite/nemos-desktop/issues/new/choose) saying what you were doing, what happened, your system and your Nemos version (**Settings > General > Updates**).

No GitHub account? Click a face under **Do you like Nemos?**, in the right-hand panel, and write your message: the team receives it by e-mail.

The `nemos.log` file, in the [data folder](../../data/files/), often helps. Read it before attaching it, and never attach `MES_CLES.txt`.
