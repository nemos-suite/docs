---
title: Choisir ton IA
description: Clé gratuite, abonnement déjà payé, clé payante ou modèle sur ton ordinateur, ce que chaque choix permet et ce qu'il coûte.
---

Nemos n'a pas d'IA à lui : il se branche sur celle que tu choisis. Tu peux en changer quand tu veux, tes notes et tes souvenirs ne bougent pas.

| Ton cas | Prends | À savoir |
|---|---|---|
| Je veux essayer sans payer | **Gemini**, clé gratuite | Google peut utiliser tes échanges, audio compris, pour améliorer ses produits. Il y a des limites par minute et par jour. |
| J'ai déjà un abonnement Claude ou ChatGPT | **Claude Code** ou **Codex**, connecté sur ton ordinateur | Pas de clé à coller. Ces abonnements ne transcrivent pas l'audio : ajoute un modèle de transcription. |
| Mes réunions sont confidentielles | **Whisper** et **Ollama**, sur ton ordinateur | Rien ne sort, mais il faut un ordinateur assez récent et c'est plus lent. |
| Je veux un hébergement en Europe | **Mistral**, ou **Scaleway** en France | Payant à l'usage. |
| J'ai déjà une clé d'API | **OpenAI**, **Anthropic**, **Groq**, **OpenRouter** ou un service compatible OpenAI | Tu paies directement le fournisseur. |

Les ordres de grandeur sont dans [Combien ça coûte](../../modeles/couts/).

## Obtenir une clé Gemini gratuite

1. Ouvre [aistudio.google.com/apikey](https://aistudio.google.com/apikey) et connecte-toi avec un compte Google.
2. Clique sur **Create API key** et copie la clé.
3. Dans Nemos, ouvre **Réglages > Intelligence artificielle**, clique sur **Ajouter une IA**, choisis Gemini et colle la clé.

La même clé sert à discuter, à transcrire et à faire parler Nemos.

## Utiliser ton abonnement Claude ou ChatGPT

1. Installe Claude Code (pour Claude) ou Codex (pour ChatGPT) et connecte-toi avec ton compte.
2. Dans Nemos, **Ajouter une IA** te le propose.
3. Ajoute un modèle de **transcription** à côté : Gemini, Groq, Mistral, OpenAI ou Whisper sur ton ordinateur.

Avec l'abonnement Claude, une réponse peut prendre plus de dix secondes. C'est un [problème connu](https://github.com/nemos-suite/nemos-desktop/issues/574).

## Prévoir un modèle de secours

Mets-en deux ou trois dans chaque liste. Quand le premier est surchargé ou a atteint sa limite, Nemos passe au suivant sans te déranger. Voir [Les listes de modèles](../../modeles/listes/).
