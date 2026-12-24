---
title: Connecter un service
description: Brancher Notion, Slack, Gmail, Linear, GitHub ou un webhook une seule fois pour toutes les apps de Nemos.
---

Un service se branche une fois, dans **Réglages > Connecteurs**. Toutes les apps s'en servent ensuite : l'envoi d'un compte rendu, une demande dans Dialogue, un agent.

1. Cherche le service dans la liste et clique dessus.
2. Suis les étapes affichées. Selon le service, c'est une connexion en un clic dans ton navigateur, une clé ou une adresse à coller.
3. Teste la connexion.

Tu as plusieurs comptes ? Ouvre le service, puis **Ajouter un autre compte**.

## Ce que tu peux brancher

| Famille | Services |
|---|---|
| **Messages** | Gmail, Outlook et autres messageries, Slack, Microsoft Teams, Discord, Google Chat |
| **Projets et tâches** | Notion, Linear, Todoist, ClickUp, Airtable, monday.com, Productboard, Zite, Things (Mac) |
| **Documents et design** | Miro, Wix, Jotform, Webflow |
| **Ventes et clients** | Attio, Close, Apollo, Brevo ; HubSpot, Salesforce, Affinity et Pipedrive par Zapier |
| **Données** | Amplitude, ThoughtSpot, Mixpanel, Stripe |
| **Développement** | GitHub, Sentry, Grafana, Supabase, Cloudflare, Retool, Netlify |
| **Recrutement** | Greenhouse |
| **Automatisation** | Zapier, webhooks (n8n, Make) |

Un service absent de la liste peut souvent être ajouté par un [serveur MCP](../mcp/).

## Gmail

Gmail refuse ton mot de passe habituel. Il faut un **mot de passe d'application** :

1. Active la validation en deux étapes sur ton compte Google.
2. Crée un mot de passe sur [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords).
3. Colle-le dans Nemos et envoie un test.

Si ton antivirus analyse les e-mails, garde **STARTTLS, port 587**.

## Slack, Teams, Discord et Google Chat

Ces services utilisent l'adresse d'un webhook, propre à un canal. Nemos t'indique où la créer. Pour écrire dans deux canaux, ajoute deux comptes.

## Webhook

Donne l'adresse de ton scénario n8n, Make ou Zapier. Dis ensuite à Nemos **quand s'en servir** et quelles informations envoyer, par exemple : « quand je demande d'ajouter une tâche. Champs : titre, échéance, projet ».

## Avant chaque envoi

Nemos affiche ce qu'il va envoyer et attend ton clic, sauf si tu as choisi un mode plus permissif dans [les autorisations](../../ordinateur/autorisations/). Les clés et mots de passe restent sur ton ordinateur et ne sont jamais réaffichés.
