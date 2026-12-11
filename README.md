# OBI — Ouvrage Bleu Ingénierie

Base du site vitrine, créée avec Next.js (App Router), TypeScript et Material UI.

## Développement

```bash
yarn install
yarn dev
```

Le site est accessible sur [http://localhost:3000](http://localhost:3000).
La page d'accueil (`src/app/page.tsx`) compose les sections sans contenir leur
contenu ni leur mise en page :

- `src/data/home.ts` : contenu typé, structuré par section (titres, descriptions,
  cartes et liens). La navigation est dérivée des sections.
- `src/components/home/` : sections, cartes réutilisables (`NumberedCard` pour
  les expertises et missions, `ReferenceCard` pour les réalisations), éléments
  partagés et en-tête/pied de page. Toutes les cartes numérotées partagent
  les mêmes styles, sans variante ; le titre et la description sont facultatifs.
- `src/components/home/home.styles.ts` : styles `sx` des composants.
- `src/theme.ts` : thème MUI.

Utiliser les breakpoints MUI (`xs`, `sm`, `md`, `lg`, `xl`), les espacements
numériques du thème et les dimensions proportionnelles (`width: 0.68` pour 68 %).
Les illustrations SVG sont stockées dans `public/`.
Le logo officiel (`public/obi-logo.jpg`) est repris sans modification du
[site OBI](https://www.bleu-ing.com/wp-content/uploads/2021/04/cropped-cropped-logo_OBI_20cm_jpeg_CMJN-2.jpg).
Le site affiche la version fournie dans `public/obi-logo.svg` ; le JPEG est
conservé comme original de référence.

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
