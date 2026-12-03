# Rapport de Phase 1 — Fondation

**Projet :** La Boîte à Merveilles — expérience littéraire numérique
**Branche :** `arena/758396c1-la-boite`
**Date :** 3 décembre 2026
**Site déployé :** <https://la-boite-a-merveilles.vercel.app>
**Statut :** livré, en attente de revue. **La Phase 2 n'a pas été commencée.**

---

## 1. Résumé

La Phase 1 pose la fondation technique et visuelle du site. Tout est en français,
répond aux exigences d'accessibilité et de performance, et tourne sur le déploiement
Vercel réel.

| Livrable demandé | État | Où |
| --- | --- | --- |
| 1. Fondation Next.js 16.5 | ✅ | `package.json`, `next.config.ts`, `src/app` |
| 2. TypeScript strict | ✅ | `tsconfig.json` (`"strict": true`) |
| 3. Design system Tailwind 4 | ✅ | `src/app/globals.css` |
| 4. Layout global responsive | ✅ | `src/app/layout.tsx`, `Header`, `Footer` |
| 5. Typographie et assets visuels | ✅ | `src/app/fonts.ts`, `src/components/Ornament.tsx` |
| 6. Composants UI réutilisables | ✅ | `src/components/` (11 composants) |
| 7. Pages 404 et 500 en français | ✅ | `not-found.tsx`, `error.tsx`, `global-error.tsx` |
| 8. Socle de la page Sources | ✅ | `src/app/a-propos/page.tsx`, `src/content/sources.ts` |
| 9. Déploiement de préversion Vercel | ✅ | voir §7 |

---

## 2. Stack technique

Versions réellement installées (vérifiées par `node -e require(...)` ) :

| Outil | Version |
| --- | --- |
| Next.js | **16.5.0** (App Router, Turbopack) |
| React / React DOM | **19.3.1** |
| TypeScript | **5.9.3** (`strict: true`) |
| Tailwind CSS | **4.3.5** (`@tailwindcss/postcss`) |
| ESLint | 9.x + `eslint-config-next` 16.5.0 |
| Node (local) | v22.22.3 (Vercel : Node 26.x) |

Aucune dépendance superflue : pas de bibliothèque d'animation, d'icônes ou d'UI.
Les motifs sont dessinés en SVG natif.

### Choix structurants

- **Rendu statique total** : les 14 routes sont pré-rendues au build (`○ Static`).
  Aucun serveur, aucune base de données, aucun appel réseau au runtime.
- **`reactStrictMode`** activé, **en-tête `X-Powered-By`** désactivé.
- **Polices locales** via `next/font/local` : aucun appel à Google Fonts au runtime.
- **Progression** en `localStorage` (composant `ProgressBar` déjà branché dans l'en-tête,
  valeur initiale à 0 % en attendant la Phase 4).

---

## 3. Design system (Tailwind 4)

### Palette (tokens `@theme` dans `globals.css`)

| Token | Valeur | Usage |
| --- | --- | --- |
| `bordeaux` | `#5e1224` | Couleur primaire, titres, boutons |
| `bordeaux-fonce` | `#47101c` | États survolés, niveaux avancés |
| `or` | `#c9a227` | Accents sur fond sombre, filets |
| `or-doux` | `#e3c766` | Texte d'accent sur bordeaux |
| `or-profond` | `#7d6314` | **Accents lisibles sur ivoire** (5,09:1) |
| `ivoire` | `#f7f1e3` | Fond principal |
| `ivoire-fonce` | `#efe6d2` | Fonds secondaires, en-têtes de tableau |
| `cedre` | `#2b1d12` | Pied de page, fonds profonds |
| `emeraude` | `#1e4d3b` | Badge « Fait », réussite |
| `encre` / `encre-doux` | `#17120e` / `#4d443a` | Texte courant / secondaire |
| `bordure` | `#d9cdb2` | Filets et séparateurs |

### Typographie

Quatre familles auto-hébergées, uniquement les graisses utiles :

| Famille | Rôle | Graisses | Préchargée |
| --- | --- | --- | --- |
| Cormorant Garamond | Titres, display | 600, 700 | oui (2 fichiers) |
| Source Serif 4 | Texte courant | 400, 600 | oui (2 fichiers) |
| Jost | Interface, métadonnées | 400, 500 | oui (2 fichiers) |
| Amiri | Accents arabes, citations | 400 (arabe + latin) | non |

**Optimisation appliquée :** le poids Amiri 700 (≈ 100 Ko) n'était utilisé nulle part ;
il a été retiré du build et du dépôt. Poids total des polices : **235 Ko** sur 8 fichiers,
dont **107 Ko réellement préchargés** (6 fichiers critiques en `preload`).

### Composants du design system

`Container`, `Button` (3 variantes × 3 tailles), `Badge` (6 variantes sémantiques, dont
« Fait » et « Analyse »), `Card`, `Ornament` + `BrandMark` (SVG zellige original),
`Breadcrumb`, `ProgressBar`, `ChapterNav`, `Timeline`, `Quiz`, `SectionEnPreparation`.

### Décisions anti-« esthétique IA »

- Aucun dégradé décoratif, aucun verre dépoli, aucune animation gratuite.
- Motif de papier en grain via un `feTurbulence` inline (aucune image externe).
- Ornement zellige construit géométriquement (deux carrés pivotés à 45°).
- Lettrine éditoriale disponible (`.lettrine`) pour les futurs textes de chapitre.
- Longueur de ligne limitée à 65 caractères (`.texte-long`).

---

## 4. Responsive, accessibilité, SEO

### Responsive

- Points de rupture Tailwind standards ; menu mobile accessible (`aria-expanded`,
  `aria-controls`), navigation repliée sous 1024 px.
- Grilles fluides (1 → 2 → 3 colonnes) ; tableaux défilants horizontalement sur mobile
  (aucun débordement de page).
- Tailles de titres progressives (`text-4xl` → `sm:text-5xl` → `lg:text-7xl`).

### Accessibilité (contrôles passés)

- **Contrastes calculés** (formule WCAG, script de vérification) : encre/ivoire 16,51:1 ;
  encre-doux/ivoire 8,46:1 ; bordeaux/ivoire 11,74:1 ; ivoire/bordeaux 11,74:1 ;
  or/cèdre 6,74:1 ; encre/or 7,69:1 ; encre-doux/ivoire-foncé 7,68:1.
  Tous les textes dépassent **AA** et la majorité atteint **AAA**.
- **Corrections apportées pendant la phase :**
  1. Séparateur de fil d'Ariane : 2,15:1 → 8,46:1.
  2. Bordure du bouton fantôme sur bordeaux : 3,94:1 → 7,90:1.
  3. Chiffres 01–07 et ornements sur ivoire : 2,15:1 → 5,09:1 (nouveau token `or-profond`).
- Lien d'évitement « Aller au contenu » (premier élément focusable, visible au focus).
- Repères `<header>`, `<main id="contenu">`, `<footer>`, `<nav aria-label>` multiples
  correctement étiquetés, `aria-current="page"` sur l'élément actif.
- Un seul `<h1>` par page ; hiérarchie de titres continue.
- Tableaux : en-têtes `scope="col"` / `scope="row"`, légendes de colonnes explicites.
- `prefers-reduced-motion` : animations et défilement doux neutralisés.
- Focus visible personnalisé (`outline` or de 2 px, décalage 3 px).
- Langue déclarée : `<html lang="fr">` sur toutes les pages, y compris les erreurs.

### SEO

- `metadataBase`, titre par gabarit (`%s · La Boîte à Merveilles`), description
  individuelle sur chaque page, Open Graph complet + carte Twitter.
- `robots.txt` (indexation autorisée + sitemap), `sitemap.xml` (8 URL),
  `manifest.webmanifest` (langue `fr`), icône SVG.
- HTML statique complet (contenu présent sans JavaScript), URLs françaises lisibles.

---

## 5. Contenu livré

### Page d'accueil (`/`)

Bannière éditoriale (bordeaux, ornement, filet or), accroche, deux appels à l'action, puis
« Le parcours du visiteur » : les sept salles numérotées. *Volontairement sobre :*
l'expérience immersive de la boîte interactive appartient à la Phase 2.

### Pages de section (`/roman`, `/chapitres`, `/personnages`, `/fes`, `/analyse`, `/academie`)

Chaque section dispose d'un **squelette honnête** : badge « Contenu en préparation ·
Phase N », description de la salle, liste de ce qu'elle contiendra, mention explicite
qu'il s'agit d'un squelette de Phase 1. Aucun contenu factice, aucune fausse donnée.

### Pages d'erreur

- `not-found.tsx` — 404 française, ton éditorial cohérent, deux sorties.
- `error.tsx` — frontière d'erreur avec bouton « Réessayer ».
- `global-error.tsx` — erreur racine autonome (styles inclus, `lang="fr"`).

### Page « À propos et sources » (`/a-propos`)

Page complète, et non un simple socle :

1. **Méthode éditoriale** : faits vs interprétations, pas de titres inventés, pas de
   citation non vérifiée, détails incertains identifiés.
2. **Édition de référence** : Seuil 1954, in-12°, 185 pp., ISBN de la réédition.
3. **Registre des 18 sources** avec type, usage et **statut d'accès**.
4. **Traçabilité par chapitre** (I–XII) : événements attestés + sources + confiance.
5. **Huit incertitudes documentées** (D1–D8) avec divergence et traitement.
6. **Crédits** (polices OFL, ornements SVG originaux).

---

## 6. Vérifications exécutées

| Contrôle | Commande | Résultat |
| --- | --- | --- |
| TypeScript strict | `npm run typecheck` | ✅ 0 erreur |
| ESLint | `npm run lint` | ✅ 0 erreur, 0 avertissement |
| Build production | `npm run build` | ✅ 14 routes statiques, 3,7 s |
| Audit de déploiement | `node scripts/audit-deploiement.mjs` | ✅ **96/96** |

### Nature de l'audit (96 vérifications)

Le script `scripts/audit-deploiement.mjs` (sans dépendance) contrôle sur le site rendu :

- **HTTP** : 200 sur les 8 pages, **404** sur une URL inexistante.
- **Structure** : un seul `<h1>` et son contenu exact, `<header>/<main>/<footer>`,
  navigation étiquetée, lien d'évitement.
- **SEO** : `<title>` attendu page par page, description, Open Graph, `robots.txt`,
  `sitemap.xml` (8 URL).
- **Performance** : polices auto-hébergées présentes et préchargées, **aucun appel** à
  `fonts.googleapis.com` / `fonts.gstatic.com`.
- **Langue** : `lang="fr"`, aucun texte d'interface anglais connu.
- **Contenu** : 18 sources, 18 liens `target="_blank"`, 18 `rel="noopener noreferrer"`,
  8 incertitudes D1–D8.
- **Sécurité** : `rel="noopener noreferrer"` systématique sur les liens externes.

Exécuté contre le serveur de production local (`npm run start`) **et** recoupé par
l'ouverture réelle des pages du domaine Vercel.

### Poids mesurés (build de production)

| Ressource | Poids |
| --- | --- |
| HTML de l'accueil | 36 Ko (dont ~21 Ko de payload RSC Next.js) |
| CSS total | 27,8 Ko (une seule feuille) |
| Polices préchargées | 107 Ko (6 fichiers) |
| JS référencé (non compressé) | 587 Ko (framework React/Next compris) |

---

## 7. Déploiement Vercel

| Élément | Valeur |
| --- | --- |
| Projet | `la-boite-a-merveilles` (`prj_g79aU1HiLxC7fj0TNBToagr6Z2HU`) |
| Dépôt lié | `monssifzhairi/la-boite`, branche de production `main` |
| URL de production | <https://la-boite-a-merveilles.vercel.app> |
| Commit déployé | `4a20bcb` |
| Environnement | Production (Hobby), région `iad1`, Node 26.x |
| Dernier build | 14,2 s, état **READY** |

**Préversion :** un déploiement de préversion (`dpl_2LCVCxQfukQpCQ6jUdRSgc7YhWyM`,
commit `725e692`) a été créé puis promu en production. Les URL de préversion sont
protégées par l'authentification Vercel du compte (comportement par défaut du projet,
`all_except_custom_domains`), elles ne sont donc pas consultables publiquement ;
la production sert le code validé.

**Contrôle du contenu déployé :** accueil, `/chapitres`, `/roman`, `/fes`, `/academie`,
`/a-propos` et `sitemap.xml` ont été ouverts sur le domaine public et comparés au code
du commit `4a20bcb` (présence des corrections D3/D4, des statuts d'accès et des titres).

---

## 8. Vérification des sources

Les 18 liens ont été ouverts un par un le 3 décembre 2026. Détail complet dans
`docs/SOURCES-VERIFICATION.md`. Résumé :

- **13 sources librement consultables.**
- **5 accès restreints**, désormais signalés sur la page : Scribd et Studocu (compte),
  Bac SMB (contrôle anti-robot CrowdSec), deux sites Google Sites (session Google).
- **Aucun lien mort.**
- Deux corrections de fond ont été faites grâce à ce test :
  - la divergence D3 s'appuie désormais sur **S6**, dont la liste des objets a été lue
    directement (S1 ne fournit pas cette liste) ;
  - D4 ne cite plus S17 comme preuve du débat sur « premier roman » (S2 et S17 le
    documentent, S17 ne concerne que l'édition).

---

## 9. Limites rencontrées (à connaître avant la revue)

### 9.1 Lighthouse n'a pas pu être exécuté dans cet environnement

C'est la limite principale à signaler. L'agent tourne dans un bac à sable sans accès
réseau sortant général :

- `apt-get` ne peut pas joindre les dépôts Debian (impossible d'installer les
  bibliothèques NSS/NSPR dont Chrome dépend) ;
- Chrome headless ne peut pas être téléchargé (hôtes de téléchargement inaccessibles) ;
- `npm` et PyPI sont accessibles, mais **aucun paquet npm/PyPI ne fournit `libnss3`**.

Lighthouse a bien été installé (13.7.0) et un Chromium a pu être récupéré, mais il ne
s'exécute pas faute de ces trois bibliothèques système. **Les scores ne sont donc pas
mesurés, et je ne les affirme pas.**

Ce qui a été fait à la place, et qui couvre la plupart des audits Lighthouse :

| Catégorie | Preuve disponible |
| --- | --- |
| Accessibilité | Contrastes calculés (tous ≥ AA), structure sémantique, liens d'évitement, ARIA vérifiés sur le HTML servi |
| Bonnes pratiques | HTTPS, pas de `console` en production, `rel="noopener"`, pas d'image non dimensionnée, aucun cookie tiers |
| SEO | `lang`, titres, descriptions, Open Graph, robots, sitemap, contenu statique complet |
| Performance | Poids mesurés, polices locales préchargées, CSS unique de 27,8 Ko, 14 routes statiques |

**Recommandation :** exécuter Lighthouse depuis une machine disposant de Chrome sur
<https://la-boite-a-merveilles.vercel.app> avant de valider la Phase 1, puis rapporter les
quatre scores. Le script `scripts/audit-deploiement.mjs` peut tourner en complément
(`node scripts/audit-deploiement.mjs`).

### 9.2 Accès réseau de l'agent

Le `fetch` de l'agent atteint les sites publics mais pas Vercel ; les pages du domaine
ont donc été contrôlées par l'outil de lecture web, et le script d'audit a été exécuté
contre le serveur de production local (mêmes artefacts que Vercel, construits par le même
commit). Ce point ne change pas le contenu livré.

### 9.3 `metadataBase` provisoire

L'URL de base est fixée à `https://la-boite-a-merveilles.vercel.app`. Si un domaine
personnalisé est adopté, il faudra mettre à jour `src/app/layout.tsx`, `sitemap.ts` et
`robots.ts` (trois occurrences).

---

## 10. État du dépôt

Commits de la phase, sur `arena/758396c1-la-boite` :

```
4a20bcb  Sources : vérification réelle des 18 liens, statut d'accès et bilan
8004c19  Phase 1 : contraste des chiffres de parcours (WCAG AA)
725e692  Phase 1 : corrections d'accessibilité (contrastes des bordures) et carte Twitter
6240077  Phase 1 : fondation Next.js 16.5, design system Tailwind 4, layout, composants, 404/500, sources
```

Arbre de travail propre (`git status` vide), aucun artefact de build suivi
(`.next`, `node_modules` ignorés), 54 fichiers suivis.

---

## 11. Prochaine étape

**Phase 2 — Expérience centrale** (non commencée, comme demandé) : la boîte interactive,
les salles du musée, la découverte immersive. Elle ne démarrera qu'après la revue de ce
rapport.

Deux points à trancher avant ou pendant cette revue :

1. **Lighthouse** : exécuter l'audit sur navigateur réel et fournir les quatre scores,
   ou accepter les preuves de substitution du §9.1 ?
2. **Domaine** : conserver l'URL `*.vercel.app` ou prévoir un domaine personnalisé
   (impact : `metadataBase`, sitemap, robots) ?
