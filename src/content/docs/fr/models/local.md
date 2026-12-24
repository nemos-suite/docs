---
title: Tout faire tourner chez toi
description: Installer Whisper et Ollama pour transcrire, résumer et discuter sans que rien ne sorte de ton ordinateur.
---

Avec un modèle pour la voix et un pour le texte sur ton ordinateur, tes réunions n'en sortent plus. C'est plus lent qu'en ligne, et il faut une machine assez récente.

## La voix : Whisper

1. Ouvre **Réglages > Intelligence artificielle > Modèles sur ce PC**.
2. Sous **Pour la voix (Whisper)**, télécharge le modèle conseillé. Il pèse de 75 Mo à 1,5 Go.
3. Dans **Usage des modèles > Transcription**, mets Whisper en premier.

Whisper sert aussi au **Live**. Prends-y le modèle le plus léger, il suit mieux la voix. Sur Mac, installe d'abord le moteur avec `brew install whisper-cpp`.

## Le texte : Ollama

1. Au même endroit, sous **Pour la discussion (Ollama)**, installe Ollama. Sous Windows, Nemos télécharge l'installateur officiel (environ 2 Go) et vérifie sa signature. Ailleurs, passe par [ollama.com](https://ollama.com).
2. Télécharge un modèle conseillé pour ton ordinateur.
3. Dans **Usage des modèles > LLM**, mets-le en premier.

Une réunion trop longue pour le modèle est lue en plusieurs parties. C'est plus long, mais le début compte autant que la fin.

## Vérifier que rien ne sort

:::caution
Whisper seul ne suffit pas. Si Gemini rédige le compte rendu, ta transcription part chez Google.
:::

Pour être sûr :

- retire les modèles en ligne des listes **LLM**, **Transcription** et **Live**, sinon Nemos peut y passer quand le modèle local cale ;
- choisis la voix du système dans **Texte vers parole** ;
- laisse **Appeler Nemos par son nom** décoché ;
- regarde la pastille en haut d'une note : elle dit où la transcription a été faite.

## C'est trop lent

Le panneau de droite montre la mémoire et le processeur pendant que le moteur travaille. Si le modèle est trop lourd, une alerte propose de **Passer à un modèle plus léger**. Ferme aussi les applications gourmandes pendant une réunion.
