# OBI — Ouvrage Bleu Ingénierie

Base du site vitrine, créée avec Next.js (App Router), TypeScript et Material UI.

## Développement

```bash
yarn install
yarn dev
```

Le site est accessible sur [http://localhost:3000](http://localhost:3000).
La page d'accueil se trouve dans `src/app/page.tsx`, ses styles `sx` dans
`src/app/page.styles.ts` et le thème MUI dans `src/theme.ts`.
Utiliser les breakpoints MUI (`xs`, `sm`, `md`, `lg`, `xl`), les espacements
numériques du thème et les dimensions proportionnelles (`width: 0.68` pour 68 %).
Les illustrations SVG sont stockées dans `public/`.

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
