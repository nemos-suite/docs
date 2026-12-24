---
title: Nemos dans d'autres IA
description: Donner à Claude, Cursor ou VS Code un accès en lecture seule à tes réunions.
---

Claude, Cursor, VS Code et les autres applications compatibles MCP peuvent lire et chercher tes réunions. Elles ne peuvent rien modifier, et rien n'est partagé tant que tu ne l'as pas ajouté chez elles.

Ouvre **Réglages > Connecteurs > Utiliser Nemos dans d'autres IA** : les textes à copier y sont déjà remplis avec les bons chemins.

## Claude Desktop

1. Copie le bloc affiché par Nemos.
2. Dans Claude Desktop, ouvre **Paramètres > Développeur > Modifier la configuration**.
3. Colle-le dans `claude_desktop_config.json`. Si le fichier contient déjà `mcpServers`, ajoute seulement l'entrée `nemos`.
4. Redémarre Claude.

## Claude Code

Copie la commande affichée et lance-la dans un terminal.

## Cursor, VS Code et les autres

Indique le programme de Nemos, avec l'argument `--mcp`. Cette méthode marche même quand Nemos est fermé.

:::note[Sur Mac]
Ouvre Nemos une fois depuis le Finder avant de le brancher ailleurs, sinon macOS l'arrête au premier lancement.
:::

## Par HTTP

Pour une application qui ne sait pas lancer un programme, coche **Autoriser les autres IA de cet ordinateur à lire tes réunions par HTTP**. Nemos doit rester ouvert, et l'adresse ne répond que sur ton ordinateur.

La configuration copiée contient un jeton. Traite-le comme un mot de passe : toute application qui l'a peut lire tes réunions. **Renouveler le jeton** coupe l'ancien.

## Ce qui est accessible

Les notes, synthèses, tâches et transcriptions de tes réunions, et la liste de tes modèles de synthèse. Pas ton agenda, ni tes conversations, ni ta mémoire, ni tes clés. Chaque lecture apparaît dans l'[activité](../../ordinateur/autorisations/#relire-ce-qui-a-été-fait).

:::caution
Ce que l'autre application lit part ensuite à **son** IA, avec ses propres règles.
:::
