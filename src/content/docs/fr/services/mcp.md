---
title: Ajouter un serveur MCP
description: Donner de nouveaux outils à Nemos avec un serveur MCP, local ou en ligne, ou reprendre ceux de Claude, ChatGPT et Vibe.
---

Un serveur MCP apporte des outils à Nemos : lire des fichiers, chercher dans GitHub, interroger une base de données. Ce sont les mêmes que dans Claude ou ChatGPT.

## Reprendre ceux que tu as déjà

Dans **Réglages > Connecteurs**, rubrique **Personnalisés**, choisis **Récupérer d'une autre appli**. Nemos lit les réglages de Claude Desktop, de Claude Code, de ChatGPT (ceux de Codex) et de Mistral Vibe. Coche les serveurs à importer : les fichiers de ces applis ne sont pas modifiés.

## En ajouter un

Au même endroit, choisis **Outil externe**, donne un nom, puis :

- soit une **commande** lancée sur ton ordinateur, par exemple `npx` avec ces arguments :

  ```text
  -y @modelcontextprotocol/server-filesystem C:\Users\moi\Documents
  ```

- soit une **adresse web** (`https://…/mcp`), avec son en-tête d'authentification si besoin.

**Ajouter et tester** lance le serveur et liste ses outils.

## Choisir ce qui part sans te demander

Ouvre le serveur dans **Réglages > Connecteurs** : chaque outil, et chaque groupe d'outils, a son niveau.

| Niveau | Ce que fait Nemos |
|---|---|
| **Toujours autoriser** | Utilise l'outil sans demander, même juste après avoir lu un contenu extérieur |
| **Demander, sauf en accès complet** | Te montre l'appel avant, sauf si tu as donné l'accès complet dans [les autorisations](../../computer/permissions/) |
| **Toujours demander** | Te montre l'appel avant, à chaque fois |
| **Bloquer** | N'utilise jamais l'outil |

Tant que tu n'as rien choisi, un outil que son serveur déclare en **Chercher et lire** est utilisé aussitôt, et Nemos te demande une fois par outil après avoir lu un contenu extérieur, comme une page web ou un fichier joint.

:::caution[« Toujours autoriser » est à tes risques]
Une page ou un e-mail peut cacher des instructions destinées à l'IA. Avec **Toujours autoriser** sur un outil qui modifie ou supprime, rien n'empêche de les suivre.
:::

:::caution
Un serveur lancé par une commande tourne avec tes droits. N'ajoute que des serveurs en qui tu as confiance.
:::

Les clés vont dans `MES_CLES.txt`, sur ton ordinateur. Un serveur local s'arrête après 10 minutes sans appel.
