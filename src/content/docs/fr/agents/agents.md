---
title: Créer un agent
description: Donner à un agent un rôle, un dossier, des skills et des autorisations, à partir d'un exemple ou d'un agent Claude.
---

Un agent dirige un projet : il a son âme, son dossier et ses sessions. Tu peux en avoir un pour ta compta, un pour un client, un pour ton site.

1. Dans la barre de gauche, onglet **Agents**, clique sur **Ajouter un agent-projet**.
2. Pars d'un exemple ou d'une page blanche.
3. Donne-lui un nom et une **âme** : son caractère, son rôle, sa façon de travailler, ce qu'il ne fait jamais.
4. Ajoute si besoin un dossier de projet, des [skills](../skills/), un modèle et une limite d'appels par jour.
5. Clique sur **Enregistrer**, puis commence avec lui un dialogue, une réunion ou une session de code.

L'âme joue le rôle du `SOUL.md` d'autres assistants. Garde-la courte et concrète :

```text
Tu es mon assistant comptable. Tu réponds en chiffres, sans détour.
Tu cites toujours le document d'où vient un montant.
Tu ne donnes jamais de conseil fiscal : tu me renvoies vers mon comptable.
```

## Des exemples prêts à l'emploi

- **Assistant presse-papiers** : résume, corrige ou traduit ce que tu viens de copier.
- **Rangement des Téléchargements** : propose un plan et l'applique quand tu confirmes.
- **Réponse au message affiché** : lit le message ouvert et rédige une réponse.
- **Préparation de réunion** : fait le point avant un rendez-vous, à partir de tes notes.
- **Priorités et focus** : tire trois priorités de ta liste en vrac.

Ceux qui lisent ton écran ou tes fichiers ont besoin du [contrôle de l'ordinateur](../../computer/control/). Chercher sur le web est une autorisation à part, **Recherche web**, sur la page de l'agent.

## L'appeler

Au choix, sur sa page : un bouton dans Dialogue, un mot-clé en début de phrase, ou un raccourci clavier quand Nemos est au premier plan.

## Importer depuis Claude

**Ajouter un agent-projet** lit aussi les agents de Claude Code (`~/.claude/agents`) et les projets de claude.ai, à partir du fichier `projects.json` de ton export de données. Les documents d'un projet deviennent des skills.

## Ses limites

Un agent n'a jamais plus de droits que Nemos. Si tu coupes une autorisation dans les réglages, tous tes agents la perdent aussitôt.
