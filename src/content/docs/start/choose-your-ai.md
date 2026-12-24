---
title: Choose your AI
description: Free key, a plan you already pay for, a paid key or a model on your computer, what each choice allows and what it costs.
---

Nemos has no AI of its own: it connects to the one you choose. You can switch whenever you like, your notes and memories stay put.

| Your situation | Take | Good to know |
|---|---|---|
| I want to try it without paying | **Gemini**, free key | Google may use what you send, audio included, to improve its products. There are limits per minute and per day. |
| I already have a Claude or ChatGPT plan | **Claude Code** or **Codex**, signed in on your computer | No key to paste. These plans don't transcribe audio: add a transcription model. |
| My meetings are confidential | **Whisper** and **Ollama**, on your computer | Nothing leaves, but you need a fairly recent computer and it's slower. |
| I want hosting in Europe | **Mistral**, or **Scaleway** in France | Pay as you go. |
| I already have an API key | **OpenAI**, **Anthropic**, **Groq**, **OpenRouter** or an OpenAI-compatible service | You pay the provider directly. |

For rough figures, see [What it costs](../../models/costs/).

## Get a free Gemini key

1. Open [aistudio.google.com/apikey](https://aistudio.google.com/apikey) and sign in with a Google account.
2. Click **Create API key** and copy the key.
3. In Nemos, open **Settings > Artificial intelligence**, click **Add an AI**, choose Gemini and paste the key.

The same key covers chatting, transcribing and Nemos's voice.

## Use your Claude or ChatGPT plan

1. Install Claude Code (for Claude) or Codex (for ChatGPT) and sign in with your account.
2. In Nemos, **Add an AI** offers it to you.
3. Add a **transcription** model next to it: Gemini, Groq, Mistral, OpenAI, or Whisper on your computer.

With a Claude plan, an answer can take more than ten seconds. It's a [known issue](https://github.com/nemos-suite/nemos-desktop/issues/574).

## Plan a backup model

Put two or three in each list. When the first one is overloaded or has reached its limit, Nemos moves on to the next without bothering you. See [Model lists](../../models/lists/).
