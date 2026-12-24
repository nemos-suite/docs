---
title: Run everything at home
description: Install Whisper and Ollama to transcribe, summarise and chat without anything leaving your computer.
---

With one model for voice and one for text on your computer, your meetings never leave it. It's slower than online, and you need a fairly recent machine.

## Voice: Whisper

1. Open **Settings > Artificial intelligence > Models on this PC**.
2. Under **For voice (Whisper)**, download the recommended model. It weighs between 75 MB and 1.5 GB.
3. In **Model use > Transcript**, put Whisper first.

Whisper also works for **Live**. Take the lightest model there, it keeps up with speech better. On Mac, install the engine first with `brew install whisper-cpp`.

## Text: Ollama

1. In the same place, under **For conversation (Ollama)**, install Ollama. On Windows, Nemos downloads the official installer (about 2 GB) and checks its signature. Elsewhere, get it from [ollama.com](https://ollama.com).
2. Download a model recommended for your computer.
3. In **Model use > LLM**, put it first.

A meeting too long for the model is read in several parts. It takes longer, but the beginning counts as much as the end.

## Check that nothing leaves

:::caution
Whisper alone isn't enough. If Gemini writes the recap, your transcript goes to Google.
:::

To be sure:

- remove the online models from the **LLM**, **Transcript** and **Live** lists, otherwise Nemos may switch to them when the local model stalls;
- choose the system's voice in **Text to speech**;
- leave **Call Nemos by its name** unticked;
- look at the badge at the top of a note: it says where the transcription was done.

## It's too slow

The right-hand panel shows memory and processor use while the engine is working. If the model is too heavy, an alert offers to **Switch to a lighter model**. Close demanding apps during a meeting too.
