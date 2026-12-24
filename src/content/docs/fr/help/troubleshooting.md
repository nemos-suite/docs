---
title: Résoudre un problème
description: Transcription bloquée, micro refusé, clé rejetée, limite atteinte, raccourci muet, les solutions aux soucis courants de Nemos.
---

## La transcription est bloquée

Un bandeau orange donne la raison : limite atteinte, crédit épuisé, clé refusée ou service injoignable. **L'audio est gardé**, rien n'est perdu.

1. Clique sur **Ouvrir les réglages de l'IA** et corrige la cause, ou ajoute un autre modèle de transcription.
2. Clique sur **Réessayer les morceaux en échec**.

Les passages manquants, marqués « ⚠ 2 min non transcrite », sont remplacés par leur texte. Si c'était une limite gratuite, la transcription reprend aussi toute seule plus tard.

## Nemos n'entend pas les autres participants

- Ouvre la flèche à côté de **Transcription** et regarde le niveau « Les autres » pendant qu'ils parlent.
- Vérifie que la visio sort bien par la sortie son choisie dans ton système.
- Sur Mac, vérifie [l'autorisation d'enregistrer l'audio du système](../mac-and-linux/#enregistrer-une-réunion).

## Micro refusé

Autorise le micro pour Nemos dans les réglages de ton système, puis relance Nemos. Si le micro est très faible, monte son niveau d'entrée dans les réglages de son.

## « Ma clé Gemini est refusée »

Crée une clé sur [aistudio.google.com/apikey](https://aistudio.google.com/apikey), puis clique sur **Changer la clé** sur la carte Gemini, dans **Réglages > Intelligence artificielle**.

## « Limite gratuite atteinte »

L'offre gratuite est limitée par minute et par jour. Attends un peu, ou ajoute un second modèle : Nemos y passera tout seul. Voir [Les listes de modèles](../../models/lists/).

## « Aucun modèle disponible »

Aucune IA n'est branchée pour cet usage. Suis [Choisir ton IA](../../start/choose-your-ai/).

## Un raccourci ne répond plus

Attends une minute, Nemos relance sa surveillance du clavier. Sinon, quitte-le complètement (clic droit sur l'icône, près de l'horloge) et relance-le. Sous Wayland, les raccourcis ne marchent que dans la fenêtre de Nemos.

## Le clavier devient lent

Quitte Nemos depuis l'icône près de l'horloge, puis signale-le : ce n'est pas normal.

## Le navigateur piloté ne s'ouvre pas

Il a besoin de Chrome ou d'Edge. Installe l'un des deux.

## Une réponse est à côté de la plaque

Regarde **Ce qui a été envoyé**, sous la réponse. Tu verras si l'IA avait la bonne réunion et les bons souvenirs. **Refaire avec…** essaie un autre modèle.

## Signaler un problème

[Ouvre une issue sur GitHub](https://github.com/nemos-suite/nemos-desktop/issues/new/choose) en disant ce que tu faisais, ce qui s'est passé, ton système et ta version de Nemos (**Réglages > Général > Mises à jour**).

Pas de compte GitHub ? Clique sur une tête sous **Nemos te plaît ?**, dans le panneau de droite, et écris ton message : l'équipe le reçoit par e-mail.

Le journal `nemos.log`, dans le [dossier de données](../../data/files/), aide souvent. Relis-le avant de le joindre, et ne joins jamais `MES_CLES.txt`.
