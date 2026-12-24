# Documentation de Nemos

Le site de documentation de [Nemos Desktop](https://github.com/nemos-suite/nemos-desktop), publié sur **https://nemos-suite.github.io/docs/**.

## Modifier une page

Les pages sont des fichiers Markdown : l'anglais, langue par défaut, dans `src/content/docs/`, le français dans `src/content/docs/fr/`. Une page porte le même nom de fichier dans les deux langues : une modification se fait des deux côtés. Le plus simple : le lien « Modifier cette page » en bas de chacune. Un push sur `main` publie le site en une à deux minutes.

Pour ajouter une page, crée le fichier dans les deux langues avec un `title` et une `description`, puis ajoute son nom à la barre latérale dans `astro.config.mjs`.

- **Liens internes** : relatifs, avec une barre à la fin (`../transcription/`). La CI échoue si un lien ne mène nulle part.
- **Ton** : on tutoie en français, une action par étape, les libellés de l'application en gras et à l'identique.
- **Libellés anglais** : ceux de `public/i18n.js` dans nemos-desktop.
- **Captures** : dans `src/assets/en/` et `src/assets/fr/`, sans donnée réelle.

## En local

Il faut Node 22.22 ou plus récent.

```sh
npm ci
npm run dev     # http://localhost:4321/docs/
npm run build   # construit le site et vérifie les liens
```

Le site est fait avec [Astro Starlight](https://starlight.astro.build). Les couleurs, dans `src/styles/nemos.css`, sont celles de l'application. `public/sphere.js` est une copie de `public/sphere.js` de nemos-desktop.

Licence [MIT](LICENSE). Icônes [Lucide](https://lucide.dev) (ISC).
