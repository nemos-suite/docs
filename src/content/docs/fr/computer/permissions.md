---
title: Autorisations et arrêt d'urgence
description: Choisir ce que Nemos fait sans demander, lui interdire des sites ou des applis, tout arrêter et relire ce qu'il a fait.
---

## Tout arrêter

Appuie sur <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Échap</kbd>. Tu peux aussi cliquer sur **Arrêter** dans le bandeau orange, ou dire « stop Nemos ».

Sous Linux avec Wayland, ce raccourci ne marche que si la fenêtre de Nemos est au premier plan.

## Choisir le niveau de confirmation

Dans **Réglages > Créateurs et plugins > Contrôle de l'ordinateur > Autorisations** (clique sur **Régler** à côté de Contrôle de l'ordinateur). Le choix vaut pour Nemos et pour tous tes agents.

| Mode | Ce qui part sans te demander |
|---|---|
| **Demander à chaque fois** | Seulement les lectures et les recherches |
| **Accepter les modifications de fichiers** | Aussi ce qui crée ou modifie des fichiers dans les dossiers autorisés |
| **Intelligent** | Tout, sauf les actions risquées : supprimer, envoyer, payer, publier, se connecter, installer, sortir des dossiers autorisés |
| **Autonome** | Tout, même après la lecture d'une page web |
| **Accès complet** | Tout, commandes et services connectés compris. Seules les commandes qui détruisent un disque, le système ou ton dossier personnel restent confirmées |

:::danger[Autonome et Accès complet]
Une page web, un mail ou un document piégé peut contenir des consignes cachées. Dans ces deux modes, rien ne t'est demandé avant que Nemos agisse. Réserve-les aux tâches que tu surveilles.
:::

## Alléger, cas par cas

Sur une proposition d'ouverture ou de téléchargement, coche **Toujours autoriser** pour ne plus confirmer cette action sur cette appli, ce site ou ce dossier. La case n'existe pas pour le clavier, l'impression, ni ce qui vient d'une page web. La liste se vide dans les réglages.

## Interdire pour de bon

Dans **Jamais autorisé**, écris les sites, applis et dossiers que Nemos ne doit pas toucher : ta banque, par exemple. Cette liste passe avant « Toujours autoriser ».

## Relire ce qui a été fait

**Réglages > Données et sauvegarde > Voir l'activité** garde 90 jours d'actions : quoi, par qui, sur quelle cible, et si tu l'avais validée. Le contenu des messages et les clés n'y sont pas.
