---
title: Choisir les studios
description: Activer ou couper ce que Nemos sait faire, recherche web, maquettes, documents, tableurs, présentations et contrôle de l'ordinateur.
---

**Réglages > Studios** a un interrupteur pour chaque chose que Nemos sait faire. Tout est activé au départ ; éteins ce qui ne te sert pas.

| Studio | Ce qu'il fait |
|---|---|
| **Recherche web** | Cherche en ligne et lit des pages |
| **Maquettes** | Fait des pages et des écrans à [essayer dans la conversation](../../chat/documents/#essayer-une-maquette) |
| **Documents** | Écrit des fichiers Word et Markdown |
| **Tableurs** | Fait des fichiers Excel, avec des formules |
| **Présentations** | Fait des diapos PowerPoint |
| **Contrôle de l'ordinateur** | [Agit sur ton ordinateur](../control/) : applis, fichiers, écran, clavier et terminal |

Les interrupteurs valent pour Nemos et pour tous tes agents. Éteindre un studio garde tes fichiers et tes réglages.

## Créer ton propre outil

La liste des studios est fixe, mais tu peux fabriquer un petit outil avec le studio **Maquettes** :

1. Dans Dialogue, demande par exemple « fais-moi un convertisseur de devis en heures ».
2. Essaie-le sous la réponse, et demande des changements.
3. Clique sur **Garder en artefact** : il reste dans la barre de gauche et peut s'installer comme app.

Pour changer l'allure de Nemos lui-même, vois [Changer l'apparence](../../start/appearance/).

## Demander un studio éteint

Si ta demande a besoin d'un studio éteint, une carte **Studio désactivé** s'affiche dans la conversation. Clique sur **Activer** pour t'en servir, ou sur **Annuler** pour le laisser éteint. Nemos ne rallume jamais un studio sans ton accord.

## Recherche web

Demande « trouve la notice du lave-linge X » : Nemos cherche, lit les pages et répond avec les liens. Il ne demande pas avant.

Pour changer de moteur de recherche, clique sur **Régler** à côté de **Recherche web** :

- **Google (par Gemini)**, choisi au départ, demande une clé Gemini.
- **DuckDuckGo** marche sans clé.
- **Brave Search** demande une ligne `BRAVE_API_KEY=…` dans [`MES_CLES.txt`](../../data/files/).
