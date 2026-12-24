---
title: Mac et Linux
description: Les autorisations à donner sur macOS, les paquets et limites sous Linux, et ce qui diffère de Windows.
---

Nemos a les mêmes apps sur les trois systèmes, mais Windows est le mieux rodé. Sur Mac, les raccourcis, la dictée dans les autres applis et le contrôle de l'ordinateur sont récents et peu testés : [dis-nous ce qui coince](https://github.com/nemos-suite/nemos-desktop/issues/new/choose).

## Ce qui marche où

| | Mac | Linux (X11) | Linux (Wayland) |
|---|---|---|---|
| Enregistrer une réunion | Oui | Oui | Oui |
| Raccourcis depuis les autres applis | Oui | Oui | Non |
| Dicter dans une autre appli | Avec l'autorisation Accessibilité | Oui | Limité : le raccourci ne marche que dans Nemos |
| Montrer où cliquer, rappel du focus | Oui | Oui | Non |
| Dictée du système | Oui | Non | Non |

Sous Wayland, ouvre une session X11 si tu as besoin des raccourcis partout.

## Enregistrer une réunion

### Mac

Au premier enregistrement, macOS demande deux autorisations : le **micro** et l'**enregistrement de l'audio de l'ordinateur**. Accepte les deux. Nemos ne filme rien.

Si tu as refusé :

1. Ouvre **Réglages Système > Confidentialité et sécurité**.
2. Active Nemos dans **Micro**, puis dans **Enregistrement de l'écran et de l'audio système**.
3. Relance l'enregistrement.

De macOS 13 à 14.1, macOS demande l'enregistrement de l'écran à la place. Avant macOS 13, seul ton micro est enregistré.

### Linux

Nemos utilise `pulseaudio-utils`, installé avec le paquet Ubuntu et Debian, et compatible avec PipeWire. S'il manque :

```sh
sudo apt install pulseaudio-utils
```

Il enregistre le micro et la sortie son choisis dans les réglages de ton système.

## Dicter et cliquer dans les autres applis

Sur Mac, active Nemos dans **Réglages Système > Confidentialité et sécurité > Accessibilité**. Sans ça, le texte dicté va dans le presse-papiers.

## Lancer Nemos au démarrage

- **Mac** : Réglages Système > Général > Ouverture > **+** > Nemos Desktop.
- **Linux** : ajoute `Nemos --tray` aux applications au démarrage.
