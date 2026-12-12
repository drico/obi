# OBI — Ouvrage Bleu Ingénierie

Base du site vitrine, créée avec Next.js (App Router), TypeScript et Material UI.

## Développement

```bash
yarn install
yarn dev
```

Le site est accessible sur [http://localhost:3000](http://localhost:3000).
La page d'accueil (`src/app/page.tsx`) utilise la composition
`src/components/home/home-page.tsx`, sans contenir le détail des sections :

- `src/data/home.ts` : contenu typé, structuré par section (titres, descriptions,
  cartes et liens). La navigation est dérivée des sections.
- `src/components/home/` : sections, cartes réutilisables (`NumberedCard` pour
  les expertises et missions, `ReferenceCard` pour les réalisations), éléments
  partagés et en-tête/pied de page. Toutes les cartes numérotées partagent
  les mêmes styles, sans variante ; le titre et la description sont facultatifs.
- Les fichiers `*.styles.ts` à côté des composants : styles `sx` locaux.
  `layout.styles.ts` contient uniquement le conteneur et le bouton partagés.
- `src/theme.ts` : thème MUI.

Utiliser les breakpoints MUI (`xs`, `sm`, `md`, `lg`, `xl`), les espacements
numériques du thème et les dimensions proportionnelles (`width: 0.68` pour 68 %).
Les illustrations SVG sont stockées dans `public/`.
Le logo officiel (`public/obi-logo.jpg`) est repris sans modification du
[site OBI](https://www.bleu-ing.com/wp-content/uploads/2021/04/cropped-cropped-logo_OBI_20cm_jpeg_CMJN-2.jpg).
Le site affiche la version fournie dans `public/obi-logo.svg` ; le JPEG est
conservé comme original de référence.

## Exploration graphique

- `/suggestions` : galerie des dix premières chartes, `/suggestion1` à
  `/suggestion10`, basées sur les mêmes composants.
- `/test1` à `/test20` : vingt compositions indépendantes. Chaque fichier
  `src/app/testN/page.tsx` contient ses textes, sa structure et ses `sx` inline.
  Seul le sélecteur de propositions est partagé.
  Chaque exploration détaille les trois domaines d’intervention, les quatre
  missions, les deux références et l’approche de l’équipe, avec une présentation
  propre à sa direction graphique. Les textes restent à valider avant publication.
- Le sélecteur en haut permet de passer aux vingt explorations, aux chartes
  initiales ou au site actuel. Ces pages sont déclarées `noindex`.
- Les palettes des chartes initiales sont isolées dans leur propre arbre ;
  elles ne modifient pas le thème du site actuel.

## Navigation vers le code

En développement, maintenir **Option** (Alt) et cliquer sur un élément de la
page ouvre sa source dans **VS Code** (`code-inspector-plugin`).
L’inspecteur utilise Turbopack et n’est ni chargé ni activé en production.
Redémarrer `yarn dev` après une modification de sa configuration.

## Déploiement temporaire sur GitHub Pages

Le dépôt `drico/obi` est publié sous
[https://drico.github.io/obi/](https://drico.github.io/obi/), indépendamment du
site principal `drico.github.io`.

1. Dans le dépôt GitHub, ouvrir **Settings > Pages** et sélectionner
   **GitHub Actions** comme source.
2. Commiter et pousser les modifications sur `main`. Le workflow
   `.github/workflows/deploy-pages.yml` installe les dépendances, lance le lint,
   construit l’export et le publie.
3. Suivre le workflow dans l’onglet **Actions**. Il peut également être relancé
   avec **Run workflow**.

```bash
yarn build:pages
```

Cette commande génère `out/` avec le préfixe `/obi` et des répertoires contenant
un `index.html` pour chaque route. Le sélecteur reste fonctionnel sans serveur
Next.js. Les assets et les liens HTML internes utilisent `src/lib/site-path.ts`
pour respecter le préfixe ; les appels au routeur Next.js restent sans préfixe,
car celui-ci l’ajoute automatiquement.

Sans `NEXT_PUBLIC_BASE_PATH`, `yarn dev`, `yarn build` et `yarn start`
conservent le fonctionnement habituel à la racine. L’inspecteur est absent de
l’export. Ne pas utiliser `yarn start` pour servir `out/` : cet export nécessite
uniquement un serveur de fichiers statiques monté sous `/obi/`.

Le site Pages est public, même si le dépôt est privé avec un forfait compatible.
`noindex` ne constitue pas un contrôle d’accès.

## Contenu à valider avant publication

- Confirmer l'adresse e-mail de contact et les coordonnées à afficher avec Olivier.
- Valider les références, les textes et les droits de publication. Compléter les
  réalisations lorsque la carte My Maps et les informations associées seront disponibles.
- Ajouter les mentions légales et les informations relatives aux données personnelles
  selon les fonctionnalités et l'hébergement retenus.

## Vérifications

```bash
yarn lint
yarn build
```
