# LA BOÎTE À MERVEILLES — Rapport de Phase 0
## Recherche, architecture et feuille de route

**Projet :** Expérience littéraire numérique immersive — *La Boîte à Merveilles* d'Ahmed Sefrioui
**Date :** 3 décembre 2026
**Statut :** ⏸️ **EN ATTENTE D'APPROBATION** — aucune implémentation n'a été réalisée
**Branche :** `arena/758396c1-la-boite`

---

## 1. Résumé exécutif

Ce rapport constitue la livraison de la **Phase 0** : recherche documentée, architecture de l'information, concept UX, direction visuelle, proposition technique et feuille de route phasée.

**Conclusions principales :**

1. Le dépôt est **vierge** (un seul README) : aucune contrainte héritée, aucune dette technique.
2. La structure en **12 chapitres** du roman est **confirmée par de nombreuses sources concordantes** (guides d'étude, fiches de lecture, analyses universitaires). Les événements de chaque chapitre sont attestés, avec quelques divergences mineures entre sources secondaires — signalées au §3.6 et à vérifier contre le roman lui-même en Phase 3.
3. L'architecture recommandée est un **site statique haut de gamme** (Next.js + TypeScript), avec un contenu littéraire rédigé en **données typées versionnées** dans Git — aucun CMS, aucune base de données requise en v1.
4. Le suivi de progression (quiz, chapitres lus) sera géré en **localStorage** ; Supabase reste une option ultérieure, non nécessaire au MVP.
5. Le déploiement se fera sur **Vercel** (compte déjà connecté et fonctionnel).
6. **5 décisions** sont requises avant le démarrage de la Phase 1 (§11).

---

## 2. Inspection du dépôt et de l'environnement

### 2.1 Dépôt Git

| Élément | État constaté |
|---|---|
| Fichiers | Uniquement `README.md` (« # la-boite ») |
| Historique | 1 commit (« Initial commit ») |
| Branche de travail | `arena/758396c1-la-boite` (active) |
| Branche de base | `main` (commit `a5d876c`) |
| Dépôt distant | `monssifzhairi/la-boite` sur GitHub |

**Conclusion :** table rase. Aucun code existant à préserver, aucune migration nécessaire.

### 2.2 Environnement de développement

| Outil | Version |
|---|---|
| Node.js | v22.22.3 |
| npm | 10.9.8 |

### 2.3 Vercel (connecté ✅)

- Compte authentifié et fonctionnel (équipe `team_1sep9rtQZppfm2PRsNwVIXK7`).
- Projets existants : `monssif-classroom` (Vite + Supabase, en production), `mon-ro-svt`, etc.
- **Aucun projet Vercel n'existe encore pour `la-boite`** : il faudra en créer un en Phase 6 (ou dès la Phase 1 pour les previews).
- Les projets précédents utilisent Vite ; le choix du framework pour ce projet reste à trancher (§7, §11).

### 2.4 Supabase (connecté ✅)

- 4 projets existants, dont `monssif-classroom` en état `ACTIVE_HEALTHY` (région eu-west-1).
- **Recommandation : ne pas utiliser Supabase en v1.** Le suivi de progression est un besoin local (localStorage). Ajouter une base de données, l'authentification et les politiques RLS serait une complexité injustifiée pour un site de contenu statique. Supabase pourra être introduit plus tard (comptes élèves, classements) si le projet évolue.

---

## 3. Recherche littéraire

### 3.1 Faits vérifiés

| Fait | Détail | Sources concordantes |
|---|---|---|
| Auteur | Ahmed Sefrioui (1915–2004), né à Fès de parents d'origine berbère, mort à Rabat le 25 février 2004 à 89 ans | Wikipédia, Le Monde (nécrologie, 19 mars 2004), Le Figaro |
| Statut | Pionnier de la littérature marocaine d'expression française | Toutes les sources |
| Œuvre | *La Boîte à Merveilles*, écrite en 1952, publiée en 1954 chez **Le Seuil** | Toutes les sources |
| Genre | Roman autobiographique (narrateur-personnage distinct de l'auteur) | Toutes les sources |
| Structure | **12 chapitres** numérotés (I–XII), sans titres dans le roman lui-même | Toutes les sources |
| Narrateur | Sidi Mohammed, enfant de **6 ans**, fils unique ; récit encadré par un narrateur adulte (insomnie, solitude) | Toutes les sources |
| Cadre | La médina de **Fès**, dans les années 1920 (protectorat) | Toutes les sources |
| Famille | Père : Maâlem Abdeslam, **tisserand** ; mère : Lalla Zoubida | Toutes les sources |
| Durée du récit | Environ **trois saisons** (hiver, printemps, été), soit près de neuf mois | Guides d'étude (voir §3.6) |
| Événement perturbateur | La **ruine du père**, qui perd son capital au souk | Toutes les sources |
| Dénouement | Retour du père ; l'enfant rouvre sa boîte à merveilles (chapitre XII) | Toutes les sources |
| Parcours de l'auteur | École coranique, puis écoles françaises ; journaliste à *L'Action du peuple* ; conservateur de musées (Batha, Oudaya, Bab Rouah) ; directeur des Monuments historiques | Le Monde, biographies |
| Autres œuvres | *Le Chapelet d'ambre* (1949, Grand prix littéraire du Maroc — premier Marocain à le recevoir), *La Maison de servitude* (1973), *Le Jardin des sortilèges* (1989) | Toutes les sources |
| Réception | Texte inaugural du roman marocain d'expression française ; inscrit au programme scolaire marocain (examen régional de 1ʳᵉ année du baccalauréat) | Toutes les sources |

### 3.2 Structure des 12 chapitres

Les chapitres du roman sont **numérotés de I à XII sans titres**. Les intitulés ci-dessous sont des **titres éditoriaux** utilisés par les guides d'étude — ils seront présentés sur le site comme tels (jamais comme des titres de l'auteur).

| Chap. | Titre éditorial (guides) | Événements attestés par les sources | Saison* |
|---|---|---|---|
| I | Dar Chouafa | Présentation de la maison collective et de ses locataires (Lalla Kenza la voyante au rez-de-chaussée ; Driss El Aouad, Rahma et Zineb au premier étage ; Fatma Bziouya au deuxième) ; solitude de l'enfant ; la boîte à merveilles ; le bain maure ; dispute entre Lalla Zoubida et Rahma | Hiver |
| II | Visite du sanctuaire Sidi Ali Boughaleb | Retour du msid, mère souffrante ; visite de Lalla Aïcha ; visite au sanctuaire Sidi Boughaleb pour conjurer le mauvais œil ; l'enfant est griffé par un chat | Hiver |
| III | Le repas des mendiants aveugles | Journée au msid ; la lampe à pétrole ; disparition de Zineb, retrouvée à la maison des Idrissides ; repas préparé pour les mendiants | Hiver |
| IV | Les ennuis de Lalla Aïcha | Début du printemps ; visite à Lalla Aïcha ; malheurs de son mari et de son associé Abdelkader ; récit d'Abdellah l'épicier, le conteur | Printemps |
| V | L'école coranique | Le fqih annonce les préparatifs d'Achoura ; Lalla Aïcha a vendu ses biens pour aider son mari ; mort de Sidi Mohammed Ben Tahar, le coiffeur | Printemps |
| VI | Préparatifs de la fête | Organisation des équipes au msid (l'enfant chef des frotteurs) ; achat du gilet à la Kissaria ; dispute avec Zineb (chaînette volée par son chat) ; histoire de Lalla Khadija et de l'oncle Othman racontée par Rahma | Printemps |
| VII | La fête de l'Achoura | Veille d'Achoura : tambours, trompette ; visite chez le coiffeur avec le père ; jour d'Achoura : vêtements neufs, fête au msid | Printemps |
| VIII | Les bijoux du malheur | Guerre aux punaises ; visite au souk des bijoutiers pour les bracelets ; bagarre du père avec le courtier (le dellal) ; la mère refuse les bracelets, perçus comme un porte-malheur ; maladie de l'enfant | Été |
| IX | Un ménage en difficulté | Le père a perdu tout son capital ; vente des bracelets ; départ du père pour travailler aux environs de Fès (moissonneur) ; consultation du voyant Sidi El Arafi avec Lalla Aïcha | Été |
| X | Superstitions | Visite discrète chez Sidi El Arafi ; son panier évoque la boîte de l'enfant ; un messager apporte argent et provisions de la part du père | Été |
| XI | Bavardage de bonnes femmes | Visite de Salama, l'entremetteuse ; récit du mariage de Moulay Larbi avec la fille du coiffeur ; tensions du nouveau couple, présage de divorce | Été |
| XII | Le retour du père | Retour du père, joie à Dar Chouafa ; l'enfant raconte les événements ; Moulay Larbi s'est séparé de son épouse ; l'enfant, seul et rêveur, rouvre sa boîte | Été |

\* La répartition des saisons (hiver : 3 chapitres, printemps : 4, été : 5) provient des guides d'étude ; elle sera présentée comme un **cadre d'interprétation**, non comme un fait d'auteur.

### 3.3 Personnages

| Personnage | Rôle | Chapitres (attestés) |
|---|---|---|
| **Sidi Mohammed** | Narrateur, 6 ans, fils unique, rêveur et solitaire | I–XII |
| **Lalla Zoubida** | Mère, superstitieuse, soucieuse de la santé de son fils | I–XII |
| **Maâlem Abdeslam** | Père, tisserand, conteur ; ruiné puis parti travailler | I–XII |
| **Lalla Kenza** | La chouafa (voyante) de Dar Chouafa, rez-de-chaussée | I et suivants |
| **Driss El Aouad** | Voisin, premier étage | I et suivants |
| **Rahma** | Épouse de Driss El Aouad, conteuse d'histoires | I–XII |
| **Zineb** | Fille de Driss et Rahma ; sa disparition (ch. III) | I–XII |
| **Fatma Bziouya** | Voisine du deuxième étage | I et suivants |
| **Lalla Aïcha** | Amie de Zoubida, ancienne voisine ; ses malheurs conjugaux structurent le récit | II–XI |
| **Le Fqih** | Maître de l'école coranique (msid), autoritaire | II–VII |
| **Abdellah l'épicier** | Conteur dont les récits nourrissent l'imaginaire de l'enfant | IV |
| **Sidi El Arafi** | Voyant aveugle consulté par les deux amies | IX–X |
| **Moulay Larbi** | Mari de Lalla Aïcha, remarié avec la fille du coiffeur | IV–XII |
| **Driss le teigneux** | Apprenti du père | II |
| **Sidi Mohammed Ben Tahar** | Coiffeur ; sa mort (ch. V) | V |
| **Lalla Khadija & l'oncle Othman** | Couple de l'histoire racontée par Rahma | VI |
| **Salama** | Vieille entremetteuse | XI |
| **Allal Lyaacoubi** | Écolier du msid, messager du fqih | XII |

### 3.4 Lieux

Dar Chouafa (la maison collective) · le msid (école coranique) · le bain maure · la Kissaria · le souk des bijoutiers · le sanctuaire Sidi Boughaleb · la maison des Idrissides · la maison de Lalla Aïcha · la maison du voyant El Arafi · les ruelles de la médina de Fès.

### 3.5 Thèmes, symboles et analyse (faits vs interprétations)

**Faits textuels attestés :**
- Récit rétrospectif à la première personne, avec double voix (narrateur adulte / narrateur enfant).
- Incipit : le narrateur adulte, insomniaque, se penche sur sa solitude ; la nuit et le poids de la solitude déclenchent le récit.
- Excipit : la boîte est à la fois le point de départ et le point d'arrivée du récit.
- La boîte contient des objets ordinaires et hétéroclites (boules de verre, anneaux de cuivre, minuscule cadenas sans clef, clous à tête dorée, encriers vides, boutons…) que l'imagination de l'enfant rend fabuleux.
- Dominance du descriptif ; abondance de l'imparfait ; présent de narration dans l'incipit.
- Présence de mots arabes traduits ou commentés dans le contexte (procédé critiqué par certains comme « exotique »).
- Forte influence de la littérature orale : conteurs (Abdellah l'épicier), récits de Rahma, discours du père sur l'au-delà.

**Interprétations critiques (à présenter comme telles sur le site) :**
- La solitude comme thème central : l'enfant, entouré mais isolé, construit un monde intérieur.
- La boîte comme métaphore de la mémoire et de l'imaginaire.
- Opposition entre l'univers de l'enfant et le monde des adultes (violence verbale, violence corporelle au msid, escroquerie au souk).
- Espace réel (Dar Chouafa, msid, souks) vs espace virtuel (rêverie, boîte).
- Temps romanesque inégalement réparti (ch. I–VII : environ 32 jours ; ch. VIII–IX : 4 jours ; fin : un mois).
- Fès comme personnage vivant ; dimension ethnographique du roman.
- Débat critique : roman « ethnographique » et pittoresque destiné à un lectorat étranger (Gontard) vs lecture réhabilitant Sefrioui comme passeur culturel.

### 3.6 Points de vigilance — divergences entre sources

1. **Chapitre de l'incident des bracelets :** la majorité des sources le place au chapitre VIII ; quelques fiches le mentionnent dès le VII. À vérifier contre le roman en Phase 3.
2. **Titres de chapitres :** absents du roman ; les intitulés des guides sont éditoriaux.
3. **Répartition des saisons :** cadre proposé par les guides, non par l'auteur.
4. **Citations :** une seule citation courte est solidement attestée dans plusieurs sources (l'incipit : « moi, je ne dors pas. Je songe à ma solitude et j'en sens tout le poids »). Toute citation publiée sur le site devra être **vérifiée sur une édition imprimée** (Seuil) en Phase 3. Aucune autre citation ne sera utilisée sans vérification.
5. **Aucune reproduction du roman** : tous les résumés et analyses seront des textes originaux rédigés pour le site.

### 3.7 Règles éditoriales du site

- Distinguer explicitement **faits vérifiés** et **interprétations** (badge « Analyse » vs « Fait »).
- Aucune citation inventée ; citations courtes uniquement, vérifiées et sourcées.
- Page « Sources » publique listant les références utilisées (éditions, études, guides).

---

## 4. Architecture de l'information

### 4.1 Sitemap et routes

```
/                              Accueil — la boîte interactive, découverte immersive
/roman                        Le Roman — l'auteur, le contexte, l'œuvre
/chapitres                    Les 12 Chapitres — index des chapitres
/chapitres/[1..12]            Expérience de chapitre (8 blocs obligatoires)
/personnages                  Les Personnages — galerie de portraits
/personnages/[slug]           Fiche personnage (rôle, évolution, relations, chapitres)
/fes                          Explorer Fès — lieux du roman et contexte culturel
/fes/[slug]                    Fiche lieu
/analyse                      Analyse Littéraire — vue d'ensemble
/analyse/[theme]               Thèmes, symboles, narrateur, temps, espace, style
/academie                     L'Académie — accueil, progression
/academie/quiz/[slug]          Quiz interactifs (par chapitre et thématiques)
/academie/revision             Fiches de révision (synthèses)
/a-propos                      À propos, sources, crédits, mentions
404 / 500                     Pages d'erreur en français
```

### 4.2 Modèle de contenu (données typées)

Chaque chapitre est un objet typé unique, garantissant la complétude des 8 blocs exigés :

```ts
interface Chapter {
  numero: number;            // 1–12
  titreEditorial: string;    // clairement marqué comme éditorial
  saison: 'hiver' | 'printemps' | 'été';
  resume: string;            // résumé détaillé (texte original)
  chronologie: TimelineEvent[];   // déroulement chronologique
  personnages: string[];     // slugs vers /personnages
  evenementsEssentiels: string[];
  analyse: string;           // interprétation (marquée comme telle)
  vocabulaire: VocabulaireItem[]; // terme, définition, contexte
  questions: Question[];     // questions de compréhension
  quiz: Quiz;                // quiz interactif lié
}
```

Même principe pour `Personnage`, `Lieu`, `ThemeAnalyse`, `Quiz`. Les données vivent dans `src/content/` (fichiers TypeScript versionnés), validées par TypeScript strict — aucune donnée ne peut être publiée sans les 8 blocs.

### 4.3 Parcours visiteurs

| Persona | Parcours principal |
|---|---|
| **Élève** (secondaire marocain) | Accueil → chapitre → questions → quiz → progression visible dans L'Académie |
| **Enseignant** | Le Roman → Analyse → fiches de révision → ressources sourcées |
| **Curieux** | Accueil (boîte interactive) → Fès → personnages → chapitres en lecture libre |

---

## 5. Concept UX

**Concept central : « Le musée littéraire ».** Le visiteur traverse des « salles » (sections) comme dans un musée dédié à l'œuvre. La **boîte à merveilles** est la métaphore d'interface : sur l'accueil, une boîte stylisée contient des objets (boules de verre, cadenas, boutons…) ; chaque objet ouvre une porte d'entrée vers une section du site (chapitres, personnages, Fès, analyse, académie).

**Principes :**
- Lecture longue confortable : colonne étroite, interlignage généreux, chapitres numérotés en chiffres romains.
- Navigation persistante (en-tête) + navigation contextuelle (chapitre précédent/suivant, fil d'Ariane éditorial).
- Progression visible : chapitres lus, quiz réussis, badges de l'Académie (stockés localement).
- Frise chronologique par chapitre (événements dans l'ordre) et frise des saisons sur l'index des chapitres.
- Carte relationnelle des personnages (graphe simple, SVG).
- Animations sobres : fondu d'apparition au défilement, micro-interactions sur la boîte ; respect strict de `prefers-reduced-motion`.
- 100 % responsive (mobile d'abord : le public cible consulte largement sur téléphone).

---

## 6. Direction visuelle

### 6.1 Palette

| Nom | Hex | Usage |
|---|---|---|
| Bordeaux profond | `#5E1224` | Fonds sombres, en-têtes de section, accents principaux |
| Or antique | `#C9A227` | Filets, numéros de chapitre, éléments interactifs, bordures |
| Ivoire chaud | `#F7F1E3` | Fonds de lecture, surfaces claires |
| Cèdre sombre | `#2B1D12` | Texte principal, fonds profonds alternatifs |
| Vert émeraude | `#1E4D3B` | Sections « Fès », accents secondaires, réussite (quiz) |
| Encre | `#17120E` | Texte sur ivoire |

Contrastes vérifiés pour WCAG 2.2 AA (texte courant ≥ 4,5:1).

### 6.2 Typographie

| Rôle | Police | Justification |
|---|---|---|
| Titres / display | **Cormorant Garamond** (600, 700) | Éditorial, élégant, « manuscrit ancien » sans être cliché |
| Texte courant | **Source Serif 4** (400, 600) | Lisibilité longue durée, harmonie avec le display |
| Métadonnées / UI | **Jost** (400, 500) ou Inter | Contraste discret avec les serif, lisible en petit corps |
| Accents arabes | **Amiri** | Noms de lieux et termes en arabe, calligraphie authentique |
| Chiffres romains | Cormorant Garamond | Numérotation des chapitres |

Polices auto-hébergées (via `next/font` ou fichiers locaux) — aucune dépendance externe au runtime.

### 6.3 Motifs et textures

- **Zellige géométrique** : motifs SVG générés en code (étoiles à 8 branches, entrelacs) en filets or sur fonds bordeaux/cèdre — jamais d'images génériques.
- **Cèdre sculpté** : bordures et séparateurs évoquant la sculpture sur bois (lignes fines, symétrie).
- **Manuscrit** : papier ivoire à grain subtil (SVG noise), marges généreuses, lettrines sobres pour les chapitres.
- **Anti-patterns interdits** : dégradés excessifs, glassmorphism, cartes « dashboard », animations gratuites, esthétique « template IA ».

### 6.4 Stratégie d'images (aucune image sous copyright)

1. **Motifs et ornements** : SVG dessinés en code (zellige, filets, arabesques).
2. **Illustrations atmosphériques** : images originales générées (médina de Fès, Dar Chouafa, objets de la boîte) — à valider par l'utilisateur (§11).
3. **Portraits de personnages** : illustrations stylisées (aucune photographie de personnes réelles).
4. **Photographie** : uniquement si libre de droits (Unsplash/Pexels) et validée — option à trancher (§11).
5. Portrait d'Ahmed Sefrioui : uniquement si licence libre vérifiée, sinon illustration/typographie.

---

## 7. Proposition technique

### 7.1 Options envisagées

| Critère | **Option A — Next.js 15 (recommandée)** | Option B — Vite + React SPA |
|---|---|---|
| Rendu | SSG/SSR, HTML complet | SPA, rendu client |
| SEO (français, métadonnées) | Excellent (metadata API, JSON-LD) | Faible sans travail supplémentaire |
| Performance | Optimisation d'images et de polices intégrée | À construire manuellement |
| Cohérence avec l'existant | Nouveau pour ce compte (Vite utilisé avant) | Réutilise l'expérience des projets précédents |
| Complexité | Moyenne | Faible |
| Déploiement Vercel | Natif, optimal | Natif |

**Recommandation : Option A (Next.js 15 + TypeScript strict).** Le site est un site de contenu éditorial : le rendu serveur/statique, le SEO français et l'optimisation des assets sont des avantages décisifs pour un « musée littéraire ». Le surcoût de complexité est maîtrisé (pas de backend, pas de base de données).

### 7.2 Stack proposée

- **Framework :** Next.js 15 (App Router), TypeScript strict
- **Styles :** Tailwind CSS v4 + design tokens CSS (variables) — utilitaires pour la mise en page, tokens pour l'identité
- **Contenu :** fichiers TypeScript typés dans `src/content/` (aucun CMS)
- **Animations :** CSS + IntersectionObserver (zéro dépendance) ; micro-interactions de la boîte en CSS/JS vanilla
- **État local :** `localStorage` (progression, quiz, chapitres lus) via un petit hook typé
- **Qualité :** ESLint, Prettier, `tsc --noEmit`, build de production en CI locale avant chaque livraison
- **Dépendances :** minimales (Next, React, Tailwind). Pas de librairie UI, pas de librairie d'animation lourde.

### 7.3 Supabase — décision

**Non utilisé en v1.** Justification : le seul besoin dynamique (progression) est local ; le contenu est statique et versionné. Réintroduire Supabase plus tard si des comptes ou un classement deviennent nécessaires (le connecteur est disponible et le projet `monssif-classroom` prouve le savoir-faire sur ce compte).

### 7.4 Accessibilité, SEO, performance

- WCAG 2.2 AA : contrastes, focus visible, navigation clavier, `prefers-reduced-motion`, textes alternatifs, sémantique HTML.
- SEO : métadonnées FR par page, Open Graph, sitemap.xml, robots.txt, JSON-LD `Book` / `Article`.
- Performance : SSG complet, images optimisées, polices auto-hébergées, budget JS minimal.

### 7.5 Déploiement (Phase 6)

- Nouveau projet Vercel `la-boite-a-merveilles`, connecté au dépôt GitHub, branche de production `main`, previews automatiques par branche.
- Domaine : à trancher (§11) ; en attendant, l'URL `*.vercel.app`.

---

## 8. Inventaire des contenus et assets

### 8.1 Contenus à rédiger (tous originaux, en français)

| Lot | Volume estimé |
|---|---|
| Accueil + Le Roman | ~10 pages de contenu éditorial |
| 12 chapitres × 8 blocs | 12 résumés détaillés, 12 chronologies (5–8 événements), 12 analyses, ~60 entrées de vocabulaire, 12 × 3 questions, 12 quiz (5 questions chacun) |
| 18 personnages | 18 fiches (portrait, description, évolution, relations) |
| 10 lieux | 10 fiches (contexte culturel, rôle dans le roman) |
| Analyse | 6 dossiers (thèmes, symboles, narrateur, temps, espace, style) |
| Académie | Quiz thématiques, fiches de révision, page de progression |

### 8.2 Assets visuels à produire

- 1 boîte interactive (SVG/CSS) + 6 objets (boules de verre, cadenas, boutons, clous dorés, encriers, anneaux)
- Motifs zellige SVG (3–4 variantes), filets et séparateurs
- Illustrations : accueil (médina), 12 chapitres (1 par chapitre), 10 lieux, 18 portraits stylisés
- Favicon + icônes (SVG)

---

## 9. Feuille de route phasée

### Phase 1 — Fondation design
**Livrables :** design tokens (palette, typographie), layout responsive, navigation, composants partagés (en-tête, pied de page, boutons, cartes, séparateurs, badges), pages 404/500 en français, page « À propos / Sources ».
**Critères d'acceptation :** `tsc`, ESLint et build de production verts ; navigation complète au clavier ; contrastes AA vérifiés ; aucun texte en anglais.

### Phase 2 — Expérience centrale
**Livrables :** page d'accueil immersive avec la boîte interactive ; page Le Roman (auteur, contexte, œuvre) ; index des 12 chapitres avec frise des saisons.
**Critères d'acceptation :** boîte interactive fonctionnelle sur mobile et desktop ; parcours complet Accueil → Roman → Chapitres ; performances Lighthouse ≥ 90 sur les pages clés.

### Phase 3 — Contenu littéraire
**Livrables :** les 12 chapitres complets (8 blocs chacun), 18 fiches personnages, 10 fiches lieux, 6 dossiers d'analyse ; vérification croisée des faits sensibles (§3.6) contre le roman ; page Sources publiée.
**Critères d'acceptation :** validation TypeScript des données (aucun bloc manquant) ; relecture des faits ; aucune citation non vérifiée ; aucune reproduction du texte du roman.

### Phase 4 — Apprentissage interactif
**Livrables :** moteur de quiz (QCM, vrai/faux), questions de compréhension par chapitre, fiches de révision, suivi de progression (localStorage), badges, page L'Académie.
**Critères d'acceptation :** quiz entièrement fonctionnels hors-ligne (local) ; progression persistante après rechargement ; feedback pédagogique en français pour chaque réponse.

### Phase 5 — Assurance qualité
**Livrables :** rapport de QA complet.
**Critères d'acceptation :** TypeScript strict, lint, build de production, tests responsive (360px → 1920px), navigation, accessibilité (clavier, lecteurs d'écran de base), composants interactifs, cohérence du contenu (liens internes, slugs, orthographe française).

### Phase 6 — Déploiement
**Livrables :** projet Vercel `la-boite-a-merveilles`, déploiement de production, domaine (si fourni), vérification finale en production.
**Critères d'acceptation :** URL de production fonctionnelle ; métadonnées et sitemap servis ; aucune erreur console ; rapport de déploiement.

---

## 10. Risques et mitigations

| Risque | Mitigation |
|---|---|
| Divergences entre sources secondaires sur les chapitres | Vérification contre le roman en Phase 3 ; mention des incertitudes |
| Citations inexactes | Une seule citation attestée ; vérification sur édition imprimée avant publication |
| Dérive « site scolaire générique » | Direction artistique stricte (§6), relecture visuelle à chaque phase |
| Contenu trop volumineux pour une seule passe | Production par lots (chapitres 1–4, 5–8, 9–12) avec validations intermédiaires |
| Images sous copyright | Aucune image externe non licenciée ; illustrations originales uniquement |
| Complexité inutile (backend, CMS) | Architecture statique + localStorage ; Supabase reporté |

---

## 11. Décisions requises avant la Phase 1

1. **Framework :** Next.js 15 (recommandé) ou Vite + React (expérience des projets précédents) ?
2. **Progression :** localStorage seul en v1 (recommandé) ou Supabase dès le départ (comptes, classement) ?
3. **Images :** illustrations originales générées par IA + motifs SVG (recommandé), photographie libre de droits, ou mixte ?
4. **Domaine :** un nom de domaine est-il envisagé (ex. `laboiteamerveilles.ma`) ou l'URL `*.vercel.app` suffit-elle pour le moment ?
5. **Public prioritaire :** élèves du secondaire marocain (niveau 1ʳᵉ année du baccalauréat) — le niveau de langue et de difficulté des quiz doit-il cibler ce niveau ?

---

## 12. Sources consultées

- Wikipédia — « Ahmed Sefrioui » (biographie, bibliographie)
- *Le Monde*, archives, 19 mars 2004 — nécrologie d'Ahmed Sefrioui
- *Le Figaro* (Evene) — biographie d'Ahmed Sefrioui
- Liqae Magazine — « Ahmed Sefrioui : le pionnier du roman marocain »
- Dreamjob.ma — biographie et analyse de *La Boîte à Merveilles* (PDF)
- profsamad.com — « Présentation du roman La Boîte à merveilles » (structure, temps, espaces)
- programmefrancais (Google Sites) — résumé chapitre par chapitre
- mastercours.ma — résumé des chapitres 1 à 12
- Scribd — résumé des chapitres avec repères de pages (édition Seuil)
- Français Lycée Marrakech 2 (Google Sites) — fiche de lecture, saisons, solitude
- Kezakoo — fiche de lecture (personnages, schéma narratif)
- Riwaya — analyse et critique complète
- E-monsite (Prof. El Arfani) — l'incipit et l'excipit
- Studocu — livret de résumés (Université Ibn Zohr)

---

*Fin du rapport de Phase 0. En attente d'approbation pour démarrer la Phase 1.*
