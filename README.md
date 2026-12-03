# La Boîte à Merveilles

Expérience littéraire numérique immersive autour du roman *La Boîte à Merveilles*
d'Ahmed Sefrioui (Éditions du Seuil, 1954).

Un « musée littéraire » en français, destiné aux élèves marocains de 1ʳᵉ année du
baccalauréat : les 12 chapitres, les personnages, la médina de Fès, l'analyse
littéraire et L'Académie (quiz à trois niveaux, fiches de révision, progression).

## Stack

- Next.js 16.5 (App Router) + React 19 + TypeScript strict
- Tailwind CSS 4 (design system : bordeaux, or antique, ivoire, cèdre, émeraude)
- Polices auto-hébergées (Cormorant Garamond, Source Serif 4, Jost, Amiri)
- Progression en `localStorage` (aucun backend en v1)
- Déploiement : Vercel

## Commandes

```bash
npm install     # installer les dépendances
npm run dev     # développement local
npm run build   # build de production
npm run start   # servir le build de production
npm run lint    # ESLint
npm run typecheck # TypeScript strict
```

## Site en ligne

<https://la-boite-a-merveilles.vercel.app>

## Documentation

- `docs/PHASE-0-REPORT.md` — rapport de Phase 0 (recherche, architecture, design system)
- `docs/PHASE-1-REPORT.md` — rapport de Phase 1 (fondation, vérifications, déploiement)
- `docs/SOURCES-VERIFICATION.md` — test réel des 18 liens de sources (03/12/2026)
- `src/content/sources.ts` — registre des sources littéraires vérifiées
- `scripts/audit-deploiement.mjs` — audit automatisé du déploiement (96 vérifications)

## Vérifications

```bash
npm run typecheck                    # TypeScript strict
npm run lint                         # ESLint
npm run build                        # build de production
node scripts/audit-deploiement.mjs   # audit du site déployé
```

Tous les contenus sont en français. Aucun passage du roman n'est reproduit :
résumés et analyses sont des textes originaux.
