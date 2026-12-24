---
title: Connect a service
description: Connect Notion, Slack, Gmail, Linear, GitHub or a webhook once for all the Nemos apps.
---

You connect a service once, in **Settings > Connectors**. All the apps can then use it: sending a recap, a request in Chat, an agent.

1. Find the service in the list and click it.
2. Follow the steps shown. Depending on the service, it's a one-click sign-in in your browser, or a key or an address to paste.
3. Test the connection.

Several accounts? Open the service, then **Add another account**.

## What you can connect

| Category | Services |
|---|---|
| **Messages** | Gmail, Outlook and other mailboxes, Slack, Microsoft Teams, Discord, Google Chat |
| **Projects and tasks** | Notion, Linear, Todoist, ClickUp, Airtable, monday.com, Productboard, Zite, Things (Mac) |
| **Documents and design** | Miro, Wix, Jotform, Webflow |
| **Sales and customers** | Attio, Close, Apollo, Brevo; HubSpot, Salesforce, Affinity and Pipedrive through Zapier |
| **Data** | Amplitude, ThoughtSpot, Mixpanel, Stripe |
| **Development** | GitHub, Sentry, Grafana, Supabase, Cloudflare, Retool, Netlify |
| **Recruiting** | Greenhouse |
| **Automation** | Zapier, webhooks (n8n, Make) |

A service that isn't listed can often be added through an [MCP server](../mcp/).

## Gmail

Gmail refuses your usual password. You need an **app password**:

1. Turn on two-step verification on your Google account.
2. Create a password at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords).
3. Paste it into Nemos and send a test.

If your antivirus scans e-mail, keep **STARTTLS, port 587**.

## Slack, Teams, Discord and Google Chat

These services use a webhook address, specific to one channel. Nemos tells you where to create it. To write to two channels, add two accounts.

## Webhook

Give the address of your n8n, Make or Zapier scenario. Then tell Nemos **when to use it** and what information to send, for example: "when I ask to add a task. Fields: title, due date, project".

## Before anything is sent

Nemos shows what it's about to send and waits for your click, unless you chose a more permissive mode in [the permissions](../../computer/permissions/). Keys and passwords stay on your computer and are never shown again.
