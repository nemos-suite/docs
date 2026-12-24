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

## Ce qui part sans te demander

- Un outil que son serveur déclare en **lecture seule** est utilisé aussitôt. Décoche **Lecture seule : sans me demander** pour qu'il demande.
- Les autres te sont proposés avec leurs paramètres.
- Quand Nemos vient de lire un contenu extérieur, comme une page web ou un fichier joint, il redemande ton accord même en lecture seule.

:::caution
Un serveur lancé par une commande tourne avec tes droits. N'ajoute que des serveurs en qui tu as confiance.
:::

Les clés vont dans `MES_CLES.txt`, sur ton ordinateur. Un serveur local s'arrête après 10 minutes sans appel.
