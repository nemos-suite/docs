---
title: Sauvegarder et changer d'ordinateur
description: Mettre tes réunions, souvenirs, agents et réglages dans un seul fichier, et les restaurer ailleurs.
---

Tes données ne sont que sur ton ordinateur : s'il tombe en panne, elles partent avec lui. Pense à faire une sauvegarde de temps en temps.

## Sauvegarder

1. Ouvre **Réglages > Données et sauvegarde** et clique sur **Sauvegarder**.
2. Coche **Inclure mes clés et mes accès** si tu veux aussi tes clés d'API, tes serveurs MCP, les mots de passe des connecteurs et l'adresse de ton agenda.
3. Range le fichier `.zip` ailleurs que sur cet ordinateur.

:::danger
Avec les clés, ce fichier donne accès à tes comptes. Garde-le dans un endroit privé et ne l'envoie à personne.
:::

## Restaurer

1. Installe Nemos sur le nouvel ordinateur. Le système peut être différent.
2. Dans **Réglages > Données et sauvegarde**, clique sur **Restaurer…** et choisis le fichier.
3. Vérifie la date et le contenu affichés, puis confirme. Nemos redémarre.

Les réglages, souvenirs et agents sont **remplacés**. Les réunions et conversations **s'ajoutent** à celles déjà là. L'état d'avant est gardé dans le dossier `sauvegardes`, pour les trois dernières restaurations.

## Ce qui n'y est pas

Les modèles locaux, les journaux, le navigateur piloté et les dossiers de tes outils de code. Réinstalle-les sur le nouvel ordinateur.
