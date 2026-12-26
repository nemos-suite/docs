---
title: Choisir les créateurs et les plugins
description: Activer ou couper ce que Nemos sait faire, recherche web, maquettes, documents, tableurs, présentations et contrôle de l'ordinateur.
---

**Réglages > Créateurs et plugins** a un interrupteur pour chaque chose que Nemos sait faire. Tout est activé au départ ; éteins ce qui ne te sert pas.

Les **créateurs** fabriquent des fichiers :

| Créateur | Ce qu'il fait |
|---|---|
| **Maquettes** | Fait des pages et des écrans à [essayer dans la conversation](../../chat/documents/#essayer-une-maquette) |
| **Documents** | Écrit des fichiers Word et Markdown |
| **Tableurs** | Fait des fichiers Excel, avec des formules |
| **Présentations** | Fait des diapos PowerPoint |

Les **plugins** vont chercher ou agir en dehors de Nemos :

| Plugin | Ce qu'il fait |
|---|---|
| **Recherche web** | Cherche en ligne et lit des pages |
| **Contrôle de l'ordinateur** | [Agit sur ton ordinateur](../control/) : applis, fichiers, écran, clavier et terminal |

Les interrupteurs valent pour Nemos et pour tous tes agents. En éteindre un garde tes fichiers et tes réglages.

## Créer un studio

Un studio est une mini-app à toi, fabriquée avec le créateur **Maquettes** :

1. Dans Dialogue, demande par exemple « fais-moi un convertisseur de devis en heures ».
2. Essaie-le sous la réponse, et demande des changements.
3. Clique sur **Garder en artefact** : il reste dans la barre de gauche et peut s'installer comme app.

Pour changer l'allure de Nemos lui-même, vois [Changer l'apparence](../../start/appearance/).

## Demander quelque chose d'éteint

Si ta demande a besoin d'un créateur ou d'un plugin éteint, une carte **Désactivé dans tes réglages** s'affiche dans la conversation. Clique sur **Activer** pour t'en servir, ou sur **Annuler** pour le laisser éteint. Nemos ne rallume jamais rien sans ton accord.

## Recherche web

Demande « trouve la notice du lave-linge X » : Nemos cherche, lit les pages et répond avec les liens. Il ne demande pas avant.

Pour changer de moteur de recherche, clique sur **Régler** à côté de **Recherche web** :

- **Google (par Gemini)**, choisi au départ, demande une clé Gemini.
- **DuckDuckGo** marche sans clé.
- **Brave Search** demande une ligne `BRAVE_API_KEY=…` dans [`MES_CLES.txt`](../../data/files/).
