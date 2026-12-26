---
title: Laisser Nemos agir sur ton ordinateur
description: Régler ou couper le contrôle de l'ordinateur, et ce que Nemos sait faire, ouvrir, chercher, télécharger, ranger, imprimer, cliquer.
---

Le contrôle de l'ordinateur est activé au départ, et Nemos demande ton accord avant chaque action. Pour le régler, ouvre **Réglages > Créateurs et plugins** et clique sur **Régler** à côté de **Contrôle de l'ordinateur** :

1. Garde **Demander à chaque fois** pour commencer.
2. Décoche ce que tu ne veux pas qu'il fasse.
3. Dans **Avancé : sites, dossiers et applis**, ajoute ceux auxquels Nemos a droit. Il n'ouvre et n'imprime que les fichiers de ces dossiers, et ne clique que dans ces applis.

:::caution[Lire ne demande rien]
Quand ta demande en a besoin, Nemos lit la fenêtre active, le presse-papiers et les dossiers autorisés sans te demander. Ce qu'il lit part à l'IA que tu utilises.
:::

Pour tout couper, utilise l'interrupteur **Contrôle de l'ordinateur** dans **Réglages > Créateurs et plugins**. Si tu l'avais déjà coupé, il le reste après une mise à jour.

## Ce que tu peux demander

| Demande | Ce que fait Nemos |
|---|---|
| « Ouvre le tableur » | Ouvre une appli de ta liste, un dossier, un fichier ou un site |
| « Télécharge ce PDF » | L'enregistre dans `Documents\Nemos\Téléchargements`, 50 Mo au plus, jamais un programme |
| « Imprime la facture en deux exemplaires » | Passe par l'appli qui ouvre ce type de fichier |
| « Range mes téléchargements » | Montre tout le plan, puis déplace. Le rangement peut être annulé |
| « Montre-moi comment créer un dossier » | Entoure le bon bouton à l'écran et attend que tu cliques toi-même |
| « Convertis ces images en JPG » | Lance une commande en arrière-plan, si tu l'as autorisé |

## Le navigateur piloté

Pour remplir un formulaire ou suivre plusieurs pages, Nemos ouvre un Chrome à part, avec un profil vide : aucun de tes comptes ni de tes mots de passe n'y est. Il faut Chrome ou Edge sur ton ordinateur.

S'il faut se connecter ou passer un captcha, Nemos te laisse la main et ne lit plus rien. Clique sur **C'est fait, continue** quand tu as terminé.

La recherche web a [son propre interrupteur](../studios/#recherche-web) et marche même quand le contrôle de l'ordinateur est coupé.

Avant d'aller plus loin, règle [les autorisations](../permissions/).
