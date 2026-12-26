---
title: Où vont tes données
description: Ce qui reste sur ton ordinateur, ce qui en sort, vers qui, et comment l'éviter, usage par usage.
---

Tes notes, transcriptions, conversations, souvenirs, réglages et clés sont enregistrés sur ton ordinateur. Nemos n'a pas de serveur qui les reçoit et ne demande aucun compte.

Ce qui sort, c'est ce que tu envoies à l'IA et aux services que **tu** as choisis.

| Quand tu… | Ce qui part | Vers | Pour que rien ne sorte |
|---|---|---|---|
| **Dictes** | Le son de ta voix | Le modèle de transcription | Whisper, ou la dictée du système |
| **Enregistres une réunion** | L'audio, effacé de ton ordinateur une fois transcrit | Le modèle de transcription | Whisper |
| **Améliores tes notes** | Tes notes et la transcription | Le modèle LLM | Ollama |
| **Discutes** | Ta question, ton profil, tes souvenirs, tes rendez-vous des 7 prochains jours, des extraits de tes notes | Le modèle LLM | Ollama |
| **Montres une fenêtre** | Une capture de cette fenêtre et ta question | Le modèle LLM | Un modèle local qui lit les images |
| **Cherches sur le web** | La recherche. Les pages lues partent ensuite au modèle LLM | Le [moteur de recherche](../../computer/studios/#recherche-web) choisi | Couper **Recherche web** dans **Réglages > Créateurs et plugins** |
| **Laisses Nemos lire ton ordinateur** | La fenêtre active, le presse-papiers ou des fichiers des dossiers autorisés, quand ta demande en a besoin | Le modèle LLM | Ollama, ou couper **Contrôle de l'ordinateur** dans **Réglages > Créateurs et plugins** |
| **Appelles Nemos par son nom** | Le son du micro, tant que la fenêtre est ouverte | Un service de reconnaissance vocale en ligne | Laisser l'option décochée |
| **Relies ton agenda** | Rien, Nemos le lit | | |
| **Partages une note** | Ce que tu as choisi | Le service branché | Ne pas cliquer sur **Envoyer** |
| **Utilises un serveur MCP** | Les paramètres de l'outil. Son résultat part ensuite au modèle LLM | Le serveur que tu as ajouté | Un serveur local et Ollama |
| **Donnes ton avis** (les têtes du panneau de droite) | Ton message, ton e-mail si tu l'ajoutes, et la version de Nemos | L'équipe de Nemos, par e-mail | Ne pas envoyer le formulaire |
| **Signales un résultat décevant** (le drapeau en haut des apps) | Ton message, la version de Nemos, ton e-mail si tu l'ajoutes, et la conversation affichée dans le formulaire | L'équipe de Nemos, par e-mail | Décocher **Joindre la conversation**, ou en effacer des passages |

Nemos demande aussi à GitHub s'il existe une nouvelle version, sans rien dire de toi. Ça se coupe dans **Réglages > Général > Mises à jour**.

:::caution[La clé Gemini gratuite]
Google peut utiliser ce que tu envoies avec une clé gratuite, audio des réunions compris, pour améliorer ses produits. Pour une réunion confidentielle, prends une clé payante ou un modèle local.
:::

## Voir ce qui est parti

- Sous une réponse, **Ce qui a été envoyé** montre ce que l'IA a lu.
- En haut d'une note, une pastille dit quel modèle l'a transcrit.
- **Réglages > Données et sauvegarde > Voir l'activité** liste les actions des 90 derniers jours.

## Pour aller plus loin

[Tout faire tourner chez toi](../../models/local/), étape par étape.
