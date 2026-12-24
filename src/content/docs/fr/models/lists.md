---
title: Les listes de modèles
description: Ranger tes modèles par usage pour que Nemos passe au suivant quand l'un est surchargé ou a atteint sa limite.
---

Deux écrans se partagent le travail :

- **Réglages > Intelligence artificielle** : tes comptes. Une carte par fournisseur, avec son état et sa consommation du jour.
- **Réglages > Usage des modèles** : qui fait quoi, et dans quel ordre.

## Quatre usages

| Liste | À quoi elle sert |
|---|---|
| **LLM** | Répondre, résumer les réunions, nettoyer la dictée |
| **Transcription** | Transformer la voix en texte |
| **Texte vers parole** | Faire parler Nemos |
| **Live** | Écrire pendant que les gens parlent |

Nemos essaie les modèles de haut en bas. Il passe au suivant quand l'un est surchargé, trop lent, ou a atteint sa limite. Glisse les lignes pour changer l'ordre. Sous chaque réponse, le nom du modèle qui l'a écrite est indiqué.

:::tip
Garde au moins un modèle local ou d'un autre fournisseur en fin de liste. Une panne chez le premier ne t'arrêtera pas au milieu d'une réunion.
:::

## Ce que sait faire chaque fournisseur

| Fournisseur | Répond | Transcrit | Parle | Offre gratuite |
|---|---|---|---|---|
| Gemini | Oui | Oui | Oui | Oui |
| Groq | Oui | Oui | Non | Oui |
| Mistral | Oui | Oui | Oui | Non |
| OpenAI | Oui | Oui | Non | Non |
| Anthropic | Oui | Non | Non | Non |
| OpenRouter | Oui | Non | Non | Modèles « :free » |
| Abonnement Claude ou ChatGPT | Oui | Non | Non | Inclus dans l'abonnement |
| Ollama (sur ton ordinateur) | Oui | Non | Non | Oui |
| Whisper (sur ton ordinateur) | Non | Oui | Non | Oui |

Les noms, prix et limites bougent souvent. Survole une IA dans **Usage des modèles** pour voir la fiche tenue à jour dans l'application.

## Limiter ta consommation

**Fixer des plafonds**, dans Intelligence artificielle, limite le nombre de requêtes par jour et par compte. Le compteur repart à zéro à minuit. Un champ vide veut dire « pas de plafond ».
