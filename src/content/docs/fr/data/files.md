---
title: Où sont tes fichiers
description: L'emplacement des notes, réglages, clés et journaux de Nemos sous Windows, macOS et Linux.
---

| Système | Dossier de données |
|---|---|
| Windows | `%APPDATA%\Nemos` |
| macOS | `~/Library/Application Support/Nemos/data` |
| Linux | `~/.local/share/nemos/data` |

## Ce qu'il contient

| Fichier ou dossier | Contenu |
|---|---|
| `reunions` | Tes notes de réunion, un dossier par note |
| `sessions` | Tes conversations archivées |
| `MES_CLES.txt` | Tes clés, mots de passe et adresses de webhook |
| `dictionnaire.json` | Tes mots à reconnaître et raccourcis texte |
| `modeles-synthese.json` | Tes modèles de compte rendu |
| `focus.json` | Tes sessions de focus |
| `whisper` | Le moteur et les modèles de transcription locale |
| `nemos.log` | Le journal, utile pour [signaler un problème](../../help/troubleshooting/#signaler-un-problème) |

:::danger
Ne partage jamais `MES_CLES.txt`. Il n'est pas nécessaire pour obtenir de l'aide.
:::

## Déplacer tes notes

**Réglages > Données et sauvegarde > Dossier de tes notes > Parcourir…** choisit un autre dossier et peut y déplacer les notes existantes. Si ce dossier disparaît, par exemple un disque débranché, les nouvelles notes vont dans celui par défaut en attendant.

## Libérer de la place

**Espace disque > Calculer l'espace utilisé**, au même endroit, montre la place prise par chaque catégorie. Les modèles locaux pèsent en général le plus lourd.
