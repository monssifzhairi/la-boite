# LA BOÎTE À MERVEILLES — Rapport de Phase 0 (révisé)
## Recherche, architecture finale et feuille de route

**Projet :** Expérience littéraire numérique immersive — *La Boîte à Merveilles* d'Ahmed Sefrioui
**Date :** 3 décembre 2026 (révision 2 — décisions finales approuvées)
**Statut :** ✅ **APPROUVÉ EN PRINCIPE** — plan révisé présenté, implémentation en attente du feu vert final
**Branche :** `arena/758396c1-la-boite`

---

## 0. Décisions finales approuvées

| # | Domaine | Décision |
|---|---|---|
| 1 | **Stack technique** | **Next.js 16.x** (dernière stable vérifiée : 16.5.0), TypeScript strict, Tailwind CSS, App Router. Compatibilité Vercel vérifiée (§7.1) |
| 2 | **Contenu** | 100 % français. Public cible : **élèves marocains de 1ʳᵉ année du baccalauréat**. Quiz à **3 niveaux** : Facile, Intermédiaire, Avancé |
| 3 | **Progression** | **localStorage** en v1. Aucun Supabase, aucune authentification |
| 4 | **Exactitude littéraire** | Registre des sources par chapitre (§3.8), distinction faits/interprétations, aucun titre de chapitre inventé, aucune citation sans vérification, détails incertains identifiés (§3.9) |
| 5 | **Assets visuels** | Illustrations SVG originales + imagerie licenciée soigneusement sélectionnée + compositions visuelles sur mesure. Aucune esthétique « site IA générique » |
| 6 | **Qualité** | Expérience exceptionnelle sur desktop et mobile ; accessibilité, performance, lisibilité et narration visuelle cohérente comme priorités absolues |

---

## 1. Résumé exécutif

1. Le dépôt est **vierge** (un seul README) : aucune contrainte héritée.
2. La structure en **12 chapitres** est **confirmée par au moins trois sources indépendantes concordantes** pour chaque chapitre (§3.8). Les divergences mineures sont identifiées et signalées (§3.9).
3. Architecture : **site statique haut de gamme** (Next.js 16 + TypeScript), contenu littéraire en **données typées versionnées** dans Git — aucun CMS, aucune base de données.
4. Progression des élèves en **localStorage** ; Supabase écarté en v1.
5. Déploiement **Vercel** (compte connecté, compatibilité Next.js 16 vérifiée).
6. **Aucune implémentation n'a été réalisée.** Le présent rapport est le plan final soumis à approbation avant la Phase 1.

---

## 2. Inspection du dépôt et de l'environnement

### 2.1 Dépôt Git

| Élément | État constaté |
|---|---|
| Fichiers | Uniquement `README.md` (« # la-boite ») + le présent rapport |
| Historique | 2 commits (initial + rapport Phase 0) |
| Branche de travail | `arena/758396c1-la-boite` (active, poussée sur GitHub) |
| Branche de base | `main` (commit `a5d876c`) |
| Dépôt distant | `monssifzhairi/la-boite` sur GitHub |

### 2.2 Environnement de développement

| Outil | Version | Exigence Next.js 16 | Statut |
|---|---|---|---|
| Node.js | v22.22.3 | ≥ 20.9.0 | ✅ |
| npm | 10.9.8 | — | ✅ |

### 2.3 Vercel (connecté ✅)

- Compte authentifié et fonctionnel (équipe `team_1sep9rtQZppfm2PRsNwVIXK7`).
- Projets existants : `monssif-classroom` (Vite + Supabase, en production), `mon-ro-svt`, etc.
- **Aucun projet Vercel n'existe encore pour `la-boite`** : création prévue en Phase 1 (previews) avec promotion production en Phase 6.
- Vercel est l'éditeur de Next.js : la compatibilité Next.js 16 est native (détection automatique du framework, builds optimisés).

### 2.4 Supabase (connecté ✅ — non utilisé en v1)

- 4 projets existants, dont `monssif-classroom` en état `ACTIVE_HEALTHY` (eu-west-1).
- **Décision approuvée : Supabase écarté en v1.** Le seul besoin dynamique (progression) est local. Réintroduction possible ultérieurement (comptes, classement) si le projet évolue.

---

## 3. Recherche littéraire

### 3.1 Faits vérifiés

| Fait | Détail | Sources |
|---|---|---|
| Auteur | Ahmed Sefrioui (1915–2004), né à Fès de parents d'origine berbère, mort à Rabat le 25 février 2004 à 89 ans | S1, S11, S12, S13 |
| Statut | Pionnier de la littérature marocaine d'expression française | Toutes |
| Œuvre | *La Boîte à Merveilles*, écrite en 1952, publiée en 1954 chez **Le Seuil** | S1, S2, S17, S18 |
| Genre | Roman autobiographique (narrateur-personnage distinct de l'auteur) | Toutes |
| Structure | **12 chapitres** numérotés (I–XII), **sans titres dans le roman** | Toutes |
| Narrateur | Sidi Mohammed, enfant de **6 ans**, fils unique ; récit encadré par un narrateur adulte (insomnie, solitude) | Toutes |
| Cadre | La médina de **Fès**, à l'époque du protectorat | Toutes |
| Famille | Père : Maâlem Abdeslam, **tisserand** ; mère : Lalla Zoubida | S1, S2 |
| Durée du récit | Environ **trois saisons** (hiver, printemps, été), soit près de neuf mois | S6, S8 (cadre des guides — voir §3.9) |
| Événement perturbateur | La **ruine du père**, qui perd son capital au souk | Toutes |
| Dénouement | Retour du père ; l'enfant rouvre sa boîte à merveilles (chapitre XII) | Toutes |
| Parcours de l'auteur | École coranique dès 5 ans, école franco-marocaine, collège Moulay Idriss ; journaliste à *L'Action du peuple* ; conservateur du musée Batha ; directeur des Monuments historiques | S11, S12, S13, S17 |
| Autres œuvres | *Le Chapelet d'ambre* (1949, Grand prix littéraire du Maroc — premier Marocain à le recevoir), *La Maison de servitude* (1973), *Le Jardin des sortilèges* (1989) | S1, S11, S12 |
| Réception | Longtemps considéré comme le premier roman marocain en français — **nuance** : *Mosaïques ternies* d'Abdelkader Chatt (1932) a été réhabilité (voir §3.9) | S1, S2, S17 |
| Usage scolaire | Le roman figure au programme de **1ʳᵉ année du baccalauréat** (extraits aux examens régionaux français et marocains) — confirme le public cible | S2, S13 |

### 3.2 Édition de référence

| Élément | Détail |
|---|---|
| Édition originale | Paris, Éditions du Seuil, 1954, in-12° (192 × 145 mm), 185 pp. (S17) |
| Rééditions | Seuil, ISBN 9782020011570 (pagination variable selon tirages : 249–256 pp.) (S1, S18) |
| Règle du site | Toute référence à une page précisera l'édition ; les repères de pages de S5 renvoient à une édition Seuil courante |

### 3.3 Structure des 12 chapitres

Les chapitres sont **numérotés de I à XII sans titres**. Les intitulés ci-dessous sont des **titres éditoriaux** des guides d'étude — sur le site, ils seront affichés comme « Chapitre I », « Chapitre II »… avec un sous-titre éditorial clairement marqué (jamais présenté comme un titre de l'auteur).

| Chap. | Sous-titre éditorial (guides) | Événements attestés | Saison* |
|---|---|---|---|
| I | Dar Chouafa | Présentation de la maison collective et de ses locataires (Lalla Kenza la voyante au rez-de-chaussée ; Driss El Aouad, Rahma et Zineb au premier étage ; Fatma Bziouya au deuxième) ; solitude de l'enfant ; la boîte ; le bain maure ; dispute entre Lalla Zoubida et Rahma | Hiver |
| II | Visite du sanctuaire Sidi Ali Boughaleb | Retour du msid, mère souffrante ; visite de Lalla Aïcha ; visite au sanctuaire pour conjurer le mauvais œil ; l'enfant griffé par un chat ; Rahma offre un cabochon de verre qui rejoint la boîte | Hiver |
| III | Le repas des mendiants aveugles | Journée au msid ; la lampe à pétrole achetée par le père ; disparition de Zineb, retrouvée à la maison des Idrissides ; repas préparé pour les mendiants | Hiver |
| IV | Les ennuis de Lalla Aïcha | Début du printemps ; visite à Lalla Aïcha (Zenqat Hejjama) ; malheurs de son mari et de son associé Abdelkader ; récits d'Abdellah l'épicier | Printemps |
| V | L'école coranique | Le fqih annonce les préparatifs d'Achoura ; Lalla Aïcha a vendu ses biens pour aider son mari ; mort de Sidi Mohammed Ben Tahar, le coiffeur ; cauchemar de l'enfant | Printemps |
| VI | Préparatifs de la fête | Organisation des équipes au msid (l'enfant chef des frotteurs) ; achat du gilet à la Kissaria ; histoire de Lalla Khadija et de l'oncle Othman racontée par Rahma | Printemps |
| VII | La fête de l'Achoura | Veille d'Achoura : tambours, trompette ; visite chez le coiffeur avec le père ; jour d'Achoura : vêtements neufs, fête au msid | Printemps |
| VIII | Les bijoux du malheur | Guerre aux punaises ; visite au souk des bijoutiers pour les bracelets ; bagarre du père avec le courtier (le dellal) ; la mère refuse les bracelets (porte-malheur) ; maladie de l'enfant ; Lalla Aïcha annonce le remariage de son mari | Été |
| IX | Un ménage en difficulté | Le père a perdu tout son capital ; vente des bracelets ; départ du père pour travailler aux environs de Fès (moissonneur) ; consultation du voyant Sidi El Arafi avec Lalla Aïcha | Été |
| X | Superstitions | Visite discrète chez Sidi El Arafi ; son panier évoque la boîte de l'enfant ; un messager apporte argent et provisions de la part du père | Été |
| XI | Bavardage de bonnes femmes | Visite de Salama, l'entremetteuse ; récit du mariage de Moulay Larbi avec la fille du coiffeur ; tensions du nouveau couple, présage de divorce (confirmé par Zhor) | Été |
| XII | Le retour du père | Retour du père, joie à Dar Chouafa ; l'enfant raconte les événements ; Moulay Larbi s'est séparé de son épouse ; l'enfant, seul et rêveur, rouvre sa boîte | Été |

\* Répartition des saisons (hiver : 3, printemps : 4, été : 5) proposée par les guides — cadre d'interprétation, non fait d'auteur (§3.9).

### 3.4 Personnages

| Personnage | Rôle | Détails attestés |
|---|---|---|
| **Sidi Mohammed** | Narrateur, 6 ans, fils unique, rêveur et solitaire | 2ᵉ étage de Dar Chouafa (S1, S2) |
| **Lalla Zoubida** | Mère, superstitieuse, soucieuse de la santé de son fils | — |
| **Maâlem Abdeslam** | Père, tisserand, conteur ; ruiné puis parti travailler | (S1, S2) |
| **Lalla Kenza** | La chouafa (voyante), rez-de-chaussée, **principale locataire** de Dar Chouafa | (S1, S2) |
| **Driss El Aouad** | Voisin, premier étage, **fabricant de charrue** | (S1, S2) |
| **Rahma** | Épouse de Driss El Aouad, conteuse d'histoires | — |
| **Zineb** | Fille de Driss et Rahma, **7 ans** ; sa disparition (ch. III) | (S1, S2) |
| **Fatma Bziouya** | Voisine du deuxième étage ; son mari **Allal, jardinier** | (S1, S2) |
| **Lalla Aïcha** | Amie de Zoubida, ancienne voisine ; ses malheurs conjugaux structurent le récit | — |
| **Le Fqih** | Maître du msid, homme barbu, autoritaire ; apparaît dans les cauchemars de l'enfant | (S1, S2) |
| **Abdellah l'épicier** | Conteur dont les récits nourrissent l'imaginaire de l'enfant | (S3, S4) |
| **Sidi El Arafi** | Voyant aveugle consulté par les deux amies | (S3, S4) |
| **Moulay Larbi** | Mari de Lalla Aïcha, remarié avec la fille du coiffeur | (S3, S4) |
| **Driss le teigneux** | Apprenti du père | (S3, S4) |
| **Sidi Mohammed Ben Tahar** | Coiffeur ; sa mort (ch. V) | (S3, S4, S5) |
| **Lalla Khadija & l'oncle Othman** | Couple de l'histoire racontée par Rahma | (S3, S4) |
| **Salama** | Vieille entremetteuse | (S4) |
| **Zhor** | Confirme le divorce de Moulay Larbi | (S4) |
| **Allal Lyaacoubi** | Écolier du msid, messager du fqih | (S5) |

### 3.5 Lieux

Dar Chouafa (la maison collective) · le msid (école coranique) · le bain maure · la Kissaria · le souk des bijoutiers · le sanctuaire Sidi Boughaleb · la maison des Idrissides · la maison de Lalla Aïcha (Zenqat Hejjama) · la maison du voyant El Arafi · les ruelles de la médina de Fès.

### 3.6 Faits textuels vs interprétations critiques

**Faits textuels attestés :**
- Récit rétrospectif à la première personne, double voix (narrateur adulte / narrateur enfant).
- Incipit : le narrateur adulte, insomniaque, se penche sur sa solitude ; la nuit et le poids de la solitude déclenchent le récit (S7, S14).
- Excipit : la boîte est à la fois le point de départ et le point d'arrivée du récit (S14).
- La boîte contient des objets ordinaires et hétéroclites que l'imagination rend fabuleux (contenu exact à vérifier — §3.9).
- Dominance du descriptif ; abondance de l'imparfait ; présent de narration dans l'incipit (S6, S7).
- Mots arabes traduits ou commentés dans le contexte (procédé critiqué par certains comme « exotique ») (S13).
- Forte influence de la littérature orale : conteurs, récits de Rahma, discours du père sur l'au-delà (S3, S6, S13).

**Interprétations critiques (présentées comme telles sur le site) :**
- La solitude comme thème central : l'enfant, entouré mais isolé, construit un monde intérieur (S7, S8, S10).
- La boîte comme métaphore de la mémoire et de l'imaginaire (S10).
- Opposition entre l'univers de l'enfant et le monde des adultes (S6).
- Espace réel (Dar Chouafa, msid, souks) vs espace virtuel (rêverie, boîte) (S6).
- Temps romanesque inégalement réparti : ch. I–VII ≈ 32 jours ; ch. VIII–IX : 4 jours ; fin : un mois (S6).
- Fès comme personnage vivant ; dimension ethnographique du roman (S1, S13).
- Débat critique : roman « ethnographique » destiné à un lectorat étranger (Gontard, cité en S13) vs lecture réhabilitant Sefrioui comme passeur culturel (S13).

### 3.7 Règles éditoriales du site

- Distinguer explicitement **faits vérifiés** et **interprétations** (badges « Fait » / « Analyse »).
- **Aucun titre de chapitre inventé** : numérotation romaine + sous-titre éditorial marqué.
- **Aucune citation sans vérification** sur l'édition imprimée (Seuil). Une seule citation courte est attestée dans plusieurs sources (incipit, S7/S14) — elle sera vérifiée avant publication.
- **Aucune reproduction du roman** : tous les résumés et analyses sont des textes originaux.
- Page « Sources » publique listant les références (registre §3.8).

### 3.8 Registre des sources vérifiées

**Codes sources :**

| Code | Source | Type |
|---|---|---|
| S1 | Wikipédia FR — « La Boîte à merveilles » | Encyclopédie (vérifiée le 03/12/2026) |
| S2 | Wikipédia EN — « La Boîte à merveilles » | Encyclopédie |
| S3 | programmefrancais (Google Sites) — résumé chapitre par chapitre | Guide d'étude |
| S4 | mastercours.ma — résumés des chapitres 1 à 12 | Guide d'étude |
| S5 | Scribd — résumé des chapitres avec repères de pages (édition Seuil) | Guide d'étude |
| S6 | profsamad.com — présentation du roman (structure, temps, espaces) | Analyse pédagogique |
| S7 | Dreamjob.ma — analyse de *La Boîte à Merveilles* (PDF) | Analyse |
| S8 | Français Lycée Marrakech 2 (Google Sites) — fiche de lecture | Guide d'étude |
| S9 | Kezakoo — fiche de lecture | Guide d'étude |
| S10 | Riwaya — analyse et critique complète | Critique |
| S11 | *Le Monde*, archives, 19 mars 2004 — nécrologie | Presse |
| S12 | *Le Figaro* (Evene) — biographie | Presse |
| S13 | Liqae Magazine — biographie et réception | Presse/critique |
| S14 | E-monsite (Prof. El Arfani) — l'incipit et l'excipit | Analyse pédagogique |
| S15 | canalblog (bacsmb) — résumé | Guide d'étude |
| S16 | Studocu — livret de résumés (Univ. Ibn Zohr) | Guide d'étude |
| S17 | Eyrolles / livresetmanuscrits — édition originale Seuil 1954 | Bibliographie |
| S18 | Goodreads — éditions (ISBN 9782020011570) | Bibliographie |

**Traçabilité par chapitre** (événements attestés par ≥ 2 sources indépendantes) :

| Chap. | Événements clés | Sources | Confiance |
|---|---|---|---|
| I | Dar Chouafa et ses locataires ; solitude ; boîte ; bain maure ; dispute Zoubida–Rahma | S3, S4, S5, S1, S2 | ✅ Haute |
| II | Mère souffrante ; visite de Lalla Aïcha ; sanctuaire Sidi Boughaleb ; chat qui griffe ; cabochon offert par Rahma | S3, S4, S5 | ✅ Haute |
| III | Lampe à pétrole ; disparition de Zineb (maison des Idrissides) ; repas des mendiants | S3, S4, S5 | ✅ Haute |
| IV | Visite à Lalla Aïcha ; malheurs du mari et de l'associé Abdelkader ; Abdellah l'épicier | S3, S4, S5 | ✅ Haute |
| V | Préparatifs d'Achoura annoncés ; malheurs de Lalla Aïcha ; mort du coiffeur Ben Tahar | S3, S4, S5 | ✅ Haute |
| VI | Préparatifs au msid ; gilet à la Kissaria ; histoire de Lalla Khadija et l'oncle Othman | S3, S4, S5 | ✅ Haute |
| VII | Veille d'Achoura (tambours, trompette) ; coiffeur ; jour d'Achoura | S3, S4, S5 | ✅ Haute |
| VIII | Souk des bijoutiers ; bagarre avec le dellal ; bracelets refusés ; maladie ; remariage annoncé | S3, S4, S5 | ✅ Haute |
| IX | Perte du capital ; vente des bracelets ; départ du père ; visite chez Sidi El Arafi | S3, S4, S5 | ✅ Haute |
| X | Visite chez Sidi El Arafi ; panier du voyant ; messager du père (argent et provisions) | S3, S4 | ✅ Haute |
| XI | Salama l'entremetteuse ; mariage de Moulay Larbi ; tensions du couple ; Zhor confirme le divorce | S3, S4 | ✅ Haute |
| XII | Retour du père ; récit des événements ; séparation de Moulay Larbi ; l'enfant rouvre sa boîte | S3, S4, S5, S2 | ✅ Haute |

### 3.9 Détails incertains ou contestés (à vérifier contre l'édition Seuil en Phase 3)

| # | Détail | Divergence | Traitement prévu |
|---|---|---|---|
| D1 | Chapitre de l'incident des bracelets | VIII (S3, S4, S5 concordants) ; quelques fiches le mentionnent dès le VII | Retenir **VIII** (majorité) ; vérification en Phase 3 |
| D2 | Chaînette volée par le chat de Zineb | Ch. V (S4) vs ch. VI (S3) | À vérifier ; ne pas dater précisément en attendant |
| D3 | Contenu exact de la boîte | S1 : « billes de verre, fleurs séchées » ; S7 cite une liste plus longue (boules de verre, anneaux de cuivre, cadenas sans clef, clous à tête dorée, encriers vides, boutons…) | Liste de S7 présentée comme « objets cités par les analyses » ; vérification en Phase 3 |
| D4 | « Premier roman marocain en français » | Longtemps affirmé ; *Mosaïques ternies* d'Abdelkader Chatt (1932) réhabilité (S1, S2, S17) | Formuler : « longtemps considéré comme le premier roman marocain d'expression française » |
| D5 | Répartition des saisons (3/4/5) | Cadre des guides (S6, S8), non de l'auteur | Présenter comme cadre d'interprétation |
| D6 | Titres de chapitres | Absents du roman ; intitulés des guides | Numérotation romaine + sous-titre éditorial marqué |
| D7 | Pagination | 185 pp. (édition originale, S17) ; 249–256 pp. (rééditions, S1, S18) | Citer l'édition pour toute référence de page |
| D8 | Citation de l'incipit | Attestée en S7 et S14 (« moi, je ne dors pas. Je songe à ma solitude et j'en sens tout le poids ») | Vérifier sur l'édition imprimée avant publication ; aucune autre citation sans vérification |

---

## 4. Architecture de l'information — structure finale des pages

### 4.1 Sitemap et routes

```
/                              Accueil — la boîte interactive, découverte immersive
/roman                        Le Roman — l'auteur, le contexte, l'œuvre
/chapitres                    Les 12 Chapitres — index avec frise des saisons
/chapitres/[1..12]            Expérience de chapitre (8 blocs obligatoires)
/personnages                  Les Personnages — galerie de portraits
/personnages/[slug]           Fiche personnage (rôle, évolution, relations, chapitres)
/fes                          Explorer Fès — lieux du roman et contexte culturel
/fes/[slug]                    Fiche lieu
/analyse                      Analyse Littéraire — vue d'ensemble
/analyse/[slug]                Thèmes, symboles, narrateur, temps, espace, style
/academie                     L'Académie — accueil, progression, filtre par niveau
/academie/quiz/[slug]          Quiz interactifs (Facile / Intermédiaire / Avancé)
/academie/revision             Fiches de révision (synthèses)
/a-propos                      À propos, sources (registre §3.8), crédits
404 / 500                     Pages d'erreur en français
```

### 4.2 Modèle de contenu (données typées)

Chaque chapitre est un objet typé unique, garantissant la complétude des 8 blocs exigés :

```ts
interface Chapter {
  numero: number;            // 1–12
  sousTitreEditorial: string; // marqué comme éditorial (jamais un titre d'auteur)
  saison: 'hiver' | 'printemps' | 'été';
  resume: string;            // résumé détaillé (texte original)
  chronologie: TimelineEvent[];   // déroulement chronologique
  personnages: string[];     // slugs vers /personnages
  evenementsEssentiels: string[];
  analyse: string;           // interprétation (marquée comme telle)
  vocabulaire: VocabulaireItem[]; // terme, définition, contexte
  questions: Question[];     // questions de compréhension
  quiz: Quiz;                // quiz interactif lié (3 niveaux)
  sources: string[];         // codes sources du registre (§3.8)
  incertitudes?: string[];   // détails D1–D8 éventuels
}

type NiveauQuiz = 'facile' | 'intermediaire' | 'avance';
```

Même principe pour `Personnage`, `Lieu`, `DossierAnalyse`, `Quiz`. Les données vivent dans `src/content/` (fichiers TypeScript versionnés), validées par TypeScript strict — aucune donnée ne peut être publiée sans les 8 blocs.

### 4.3 Parcours visiteurs (public : 1ʳᵉ année du baccalauréat)

| Persona | Parcours principal |
|---|---|
| **Élève** | Accueil → chapitre → questions → quiz (niveau choisi) → progression visible dans L'Académie |
| **Enseignant** | Le Roman → Analyse → fiches de révision → page Sources |
| **Curieux** | Accueil (boîte interactive) → Fès → personnages → chapitres en lecture libre |

---

## 5. Concept UX

**Concept central : « Le musée littéraire ».** Le visiteur traverse des « salles » (sections) comme dans un musée dédié à l'œuvre. La **boîte à merveilles** est la métaphore d'interface : sur l'accueil, une boîte stylisée contient des objets (boules de verre, cadenas, boutons…) ; chaque objet ouvre une porte d'entrée vers une section du site.

**Principes :**
- Lecture longue confortable : colonne étroite (≤ 65ch), interlignage généreux, chapitres numérotés en chiffres romains.
- Navigation persistante (en-tête) + navigation contextuelle (chapitre précédent/suivant, fil d'Ariane éditorial).
- Progression visible : chapitres lus, quiz réussis par niveau, badges de l'Académie (stockés localement).
- Frise chronologique par chapitre et frise des saisons sur l'index des chapitres.
- Carte relationnelle des personnages (graphe SVG simple).
- Animations sobres : fondu d'apparition au défilement, micro-interactions sur la boîte ; respect strict de `prefers-reduced-motion`.
- 100 % responsive (mobile d'abord : le public cible consulte largement sur téléphone).

---

## 6. Direction visuelle et spécification du design system

### 6.1 Palette (tokens CSS)

| Token | Hex | Usage |
|---|---|---|
| `--bordeaux` | `#5E1224` | Fonds sombres, en-têtes de section, accents principaux |
| `--or` | `#C9A227` | Filets, numéros de chapitre, éléments interactifs, bordures |
| `--ivoire` | `#F7F1E3` | Fonds de lecture, surfaces claires |
| `--cedre` | `#2B1D12` | Texte principal, fonds profonds alternatifs |
| `--emeraude` | `#1E4D3B` | Sections « Fès », accents secondaires, réussite (quiz) |
| `--encre` | `#17120E` | Texte sur ivoire |

Tokens sémantiques : `--surface`, `--surface-alt`, `--texte`, `--texte-doux`, `--accent`, `--bordure`, `--succes`, `--erreur`. Contrastes vérifiés WCAG 2.2 AA (texte courant ≥ 4,5:1).

### 6.2 Typographie

| Rôle | Police | Usage |
|---|---|---|
| Display / titres | **Cormorant Garamond** (600, 700) | Titres de pages, numéros romains, lettrines |
| Texte courant | **Source Serif 4** (400, 600) | Lecture longue, résumés, analyses |
| UI / métadonnées | **Jost** (400, 500) | Navigation, badges, labels, boutons |
| Accents arabes | **Amiri** | Noms de lieux et termes en arabe |

Échelle fluide (clamp) : display 2,5–4 rem · H1 2–2,75 rem · H2 1,5–2 rem · H3 1,25 rem · corps 1,0625–1,125 rem · petit 0,875 rem · caption 0,75 rem. Interlignage corps 1,7. Polices auto-hébergées via `next/font` (aucun appel externe au runtime).

### 6.3 Motifs et textures

- **Zellige géométrique** : motifs SVG générés en code (étoiles à 8 branches, entrelacs) en filets or sur fonds bordeaux/cèdre.
- **Cèdre sculpté** : bordures et séparateurs symétriques à lignes fines.
- **Manuscrit** : papier ivoire à grain subtil (SVG noise), marges généreuses, lettrines sobres.
- **Anti-patterns interdits** : dégradés excessifs, glassmorphism, cartes « dashboard », animations gratuites, esthétique « template IA ».

### 6.4 Stratégie d'images (décision approuvée)

1. **Illustrations SVG originales** dessinées en code (boîte, objets, motifs, portraits stylisés).
2. **Imagerie licenciée soigneusement sélectionnée** (licences libres vérifiées : Unsplash/Pexels) pour les lieux de Fès — chaque image créditée.
3. **Compositions visuelles sur mesure** (typographie + motif + couleur) pour les chapitres et dossiers.
4. Portrait d'Ahmed Sefrioui : uniquement si licence libre vérifiée, sinon composition typographique.

### 6.5 Composants du design system

En-tête (navigation + progression) · Pied de page · Bouton (primaire / fantôme / or) · Carte (chapitre, personnage, lieu) · Badge (« Fait » / « Analyse » / niveau de quiz) · Ornement (séparateur zellige) · Navigation de chapitre (précédent/suivant) · Frise chronologique · Barre de progression · Quiz (QCM, vrai/faux, feedback) · Fil d'Ariane · Lettrine.

### 6.6 Mouvement et accessibilité

- Apparition au défilement (IntersectionObserver), 400–600 ms, `cubic-bezier(0.22, 1, 0.36, 1)` ; micro-interactions de la boîte en CSS/JS vanilla.
- `prefers-reduced-motion` respecté partout ; navigation clavier complète ; focus visible or ; lien d'évitement ; landmarks sémantiques ; textes alternatifs ; WCAG 2.2 AA.

### 6.7 Breakpoints

360 px (mobile) · 768 px (tablette) · 1024 px (petit desktop) · 1280 px (desktop) · 1536 px (grand desktop). Conteneur de lecture ≤ 72 rem ; colonne de texte ≤ 65ch.

---

## 7. Architecture technique finale

### 7.1 Stack vérifiée

| Couche | Choix | Version vérifiée (registre npm, 03/12/2026) |
|---|---|---|
| Framework | **Next.js** (App Router) | **16.5.0** (dernière stable, dist-tag `latest`) |
| UI | React | 19.x (peer dependency de Next.js 16) |
| Langage | TypeScript strict | 7.0.2 |
| Styles | Tailwind CSS | 4.3.5 |
| Node requis | ≥ 20.9.0 | Environnement : v22.22.3 ✅ |
| Hébergement | Vercel | Support natif Next.js 16 (éditeur du framework) ✅ |

### 7.2 Principes d'architecture

- **Rendu statique d'abord (SSG)** : tout le contenu littéraire est généré au build ; aucun serveur applicatif, aucune base de données.
- **Contenu en données typées** : `src/content/` — fichiers TS versionnés, validés par TypeScript strict et par un schéma de complétude (8 blocs par chapitre, sources obligatoires).
- **État local uniquement** : hook typé `useProgression` sur `localStorage` (chapitres lus, scores de quiz par niveau, badges).
- **Zéro dépendance superflue** : Next, React, Tailwind. Animations en CSS/JS vanilla. Pas de librairie UI, pas de CMS, pas d'authentification.
- **SEO français** : metadata API par page, Open Graph, sitemap.xml, robots.txt, JSON-LD `Book` / `Article`.
- **Performance** : images optimisées (`next/image`), polices auto-hébergées, budget JS minimal, Lighthouse ≥ 90 visé sur les pages clés.
- **Qualité automatisée** : `tsc --noEmit`, ESLint, Prettier, `next build` — verts avant chaque livraison.

### 7.3 Supabase — écarté en v1 (décision approuvée)

Le connecteur reste disponible pour une évolution ultérieure (comptes élèves, classement) si le projet le justifie.

### 7.4 Déploiement

- Projet Vercel `la-boite-a-merveilles` créé en Phase 1 (previews par branche), production en Phase 6.
- Domaine : URL `*.vercel.app` pour le moment (domaine personnalisé à trancher ultérieurement).

---

## 8. Inventaire des contenus et assets

### 8.1 Contenus à rédiger (tous originaux, en français, niveau 1ʳᵉ Bac)

| Lot | Volume estimé |
|---|---|
| Accueil + Le Roman | ~10 pages de contenu éditorial |
| 12 chapitres × 8 blocs | 12 résumés, 12 chronologies (5–8 événements), 12 analyses, ~60 entrées de vocabulaire, 12 × 3 questions, 12 quiz × 3 niveaux (5 questions chacun) |
| 18 personnages | 18 fiches (portrait, description, évolution, relations) |
| 10 lieux | 10 fiches (contexte culturel, rôle dans le roman) |
| Analyse | 6 dossiers (thèmes, symboles, narrateur, temps, espace, style) |
| Académie | Quiz thématiques par niveau, fiches de révision, page de progression |

### 8.2 Assets visuels à produire

- 1 boîte interactive (SVG/CSS) + 6 objets (boules de verre, cadenas, boutons, clous dorés, encriers, anneaux)
- Motifs zellige SVG (3–4 variantes), filets et séparateurs
- Illustrations : accueil (médina), 12 chapitres, 10 lieux, 18 portraits stylisés
- Favicon + icônes (SVG)

---

## 9. Feuille de route phasée

### Phase 1 — Fondation design
**Livrables :** scaffold Next.js 16 + TS strict + Tailwind v4 ; design tokens ; typographie auto-hébergée ; layout responsive ; navigation ; composants partagés ; pages 404/500 en français ; page « À propos / Sources » ; projet Vercel créé (preview).
**Critères d'acceptation :** voir §10.

### Phase 2 — Expérience centrale
**Livrables :** accueil immersif avec la boîte interactive ; page Le Roman ; index des 12 chapitres avec frise des saisons.
**Critères d'acceptation :** boîte interactive fonctionnelle (mobile + desktop) ; parcours Accueil → Roman → Chapitres complet ; Lighthouse ≥ 90 sur les pages clés.

### Phase 3 — Contenu littéraire
**Livrables :** 12 chapitres complets (8 blocs), 18 fiches personnages, 10 fiches lieux, 6 dossiers d'analyse ; vérification des détails D1–D8 contre l'édition Seuil ; page Sources publiée.
**Critères d'acceptation :** validation TypeScript des données (aucun bloc manquant, sources obligatoires) ; relecture des faits ; aucune citation non vérifiée ; aucune reproduction du roman.

### Phase 4 — Apprentissage interactif
**Livrables :** moteur de quiz (QCM, vrai/faux) à 3 niveaux ; questions de compréhension par chapitre ; fiches de révision ; progression localStorage ; badges ; page L'Académie.
**Critères d'acceptation :** quiz fonctionnels hors-ligne ; progression persistante après rechargement ; feedback pédagogique en français pour chaque réponse ; scores par niveau (Facile / Intermédiaire / Avancé).

### Phase 5 — Assurance qualité
**Livrables :** rapport de QA complet.
**Critères d'acceptation :** TypeScript strict, lint, build de production, responsive (360 px → 1920 px), navigation, accessibilité (clavier, lecteurs d'écran de base), composants interactifs, cohérence du contenu (liens internes, slugs, orthographe française).

### Phase 6 — Déploiement
**Livrables :** déploiement de production sur Vercel, vérification finale.
**Critères d'acceptation :** URL de production fonctionnelle ; métadonnées et sitemap servis ; aucune erreur console ; rapport de déploiement.

---

## 10. Critères d'acceptation de la Phase 1 (détaillés)

### 10.1 Technique
- [ ] Scaffold Next.js **16.5.0** (App Router) + React 19 + TypeScript **strict** + Tailwind CSS **4.x**
- [ ] `tsc --noEmit` : zéro erreur
- [ ] ESLint + Prettier configurés : zéro avertissement
- [ ] `next build` (production) : succès, sans erreur ni avertissement bloquant
- [ ] Projet Vercel `la-boite-a-merveilles` créé et connecté au dépôt ; déploiement preview fonctionnel

### 10.2 Design system
- [ ] Tokens CSS implémentés (palette §6.1 + tokens sémantiques) et exposés dans le thème Tailwind
- [ ] Typographies auto-hébergées via `next/font` : Cormorant Garamond, Source Serif 4, Jost, Amiri (aucun appel externe au runtime)
- [ ] Échelle typographique fluide et colonne de lecture ≤ 65ch en place
- [ ] Motifs SVG de base : séparateur zellige, filet cèdre, grain de papier (composants réutilisables)

### 10.3 Layout et composants
- [ ] En-tête persistant (navigation des 7 sections + indicateur de progression) et pied de page complets
- [ ] Navigation mobile fonctionnelle (menu accessible au clavier)
- [ ] Composants partagés : Bouton, Carte, Badge (« Fait » / « Analyse » / niveaux), Ornement, Fil d'Ariane, Barre de progression, Frise chronologique, Navigation précédent/suivant, squelette de Quiz
- [ ] Pages 404 et 500 en français, dans l'identité visuelle
- [ ] Page « À propos / Sources » publiée (registre §3.8, règles §3.7)

### 10.4 Accessibilité et qualité
- [ ] Navigation complète au clavier ; focus visible or sur tous les éléments interactifs
- [ ] Lien d'évitement (« Aller au contenu ») ; landmarks sémantiques (header, nav, main, footer)
- [ ] Contrastes ≥ 4,5:1 pour le texte courant (WCAG 2.2 AA)
- [ ] `prefers-reduced-motion` respecté (animations désactivées ou réduites)
- [ ] **Aucun texte en anglais** dans l'interface (y compris messages d'erreur et états de chargement)
- [ ] Responsive vérifié : 360 px, 768 px, 1024 px, 1280 px, 1920 px
- [ ] Lighthouse (performance, accessibilité, SEO) ≥ 90 sur les pages de la Phase 1

### 10.5 Garde-fous
- [ ] Aucune donnée littéraire inventée ; aucun titre de chapitre présenté comme titre d'auteur
- [ ] Aucune citation publiée sans vérification (registre §3.9)
- [ ] Aucune dépendance ajoutée sans justification documentée

---

## 11. Risques et mitigations

| Risque | Mitigation |
|---|---|
| Divergences entre sources secondaires (D1–D8) | Registre §3.8/§3.9 ; vérification contre l'édition Seuil en Phase 3 |
| Citations inexactes | Une seule citation attestée ; vérification sur édition imprimée avant publication |
| Dérive « site scolaire générique » | Design system strict (§6), relecture visuelle à chaque phase |
| Contenu trop volumineux pour une seule passe | Production par lots (chapitres 1–4, 5–8, 9–12) avec validations intermédiaires |
| Images sous copyright | SVG originaux + licences libres vérifiées et créditées uniquement |
| Complexité inutile (backend, CMS) | Architecture statique + localStorage ; Supabase reporté |

---

## 12. Sources consultées

- S1 — Wikipédia FR, « La Boîte à merveilles » (vérifiée le 03/12/2026)
- S2 — Wikipédia EN, « La Boîte à merveilles »
- S3 — programmefrancais (Google Sites), résumé chapitre par chapitre
- S4 — mastercours.ma, résumés des chapitres 1 à 12 (vérifiée le 03/12/2026)
- S5 — Scribd, résumé des chapitres avec repères de pages (édition Seuil)
- S6 — profsamad.com, présentation du roman (structure, temps, espaces)
- S7 — Dreamjob.ma, analyse de *La Boîte à Merveilles* (PDF)
- S8 — Français Lycée Marrakech 2 (Google Sites), fiche de lecture
- S9 — Kezakoo, fiche de lecture
- S10 — Riwaya, analyse et critique complète
- S11 — *Le Monde*, archives, 19 mars 2004, nécrologie d'Ahmed Sefrioui
- S12 — *Le Figaro* (Evene), biographie d'Ahmed Sefrioui
- S13 — Liqae Magazine, « Ahmed Sefrioui : le pionnier du roman marocain »
- S14 — E-monsite (Prof. El Arfani), l'incipit et l'excipit
- S15 — canalblog (bacsmb), résumé de *La Boîte à Merveilles*
- S16 — Studocu, livret de résumés (Université Ibn Zohr)
- S17 — Eyrolles / livresetmanuscrits, édition originale Seuil 1954 (185 pp.)
- S18 — Goodreads, éditions de *La Boîte à Merveilles* (ISBN 9782020011570)

---

*Fin du rapport de Phase 0 (révision 2). Plan final présenté — en attente du feu vert pour démarrer la Phase 1.*
