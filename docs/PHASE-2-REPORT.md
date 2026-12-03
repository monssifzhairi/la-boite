# Phase 2 — Mode Présentation

**Livrable :** une présentation de 25 diapositives, calibrée pour 12 à 15 minutes,
projetable devant une classe de 1ère Bac, avec notes du présentateur, quiz
interactif et version imprimable.
**État :** livré, testé par audits automatisés, **non validé en navigateur réel**
(voir § 6 — Limites).

---

## 1. Ce qui a été construit

### Le deck (25 diapositives)

| Partie | Diapositives | Durée |
|---|---|---|
| 1. Ouverture | 1–2 | 45 s |
| 2. L'auteur et le roman | 3–4 | 1 min |
| 3. Contexte | 5–6 | 1 min |
| 4. Les douze chapitres | 7–18 | 6 min |
| 5. La chronologie | 19 | 45 s |
| 6. Personnages et relations | 20–21 | 1 min |
| 7. Thèmes et analyse | 22–23 | 1 min 30 |
| 8. Quiz de la classe | 24 | 2 min |
| 9. Conclusion | 25 | 45 s |
| **Total** | **25** | **14 min 45 s** |

Chaque chapitre du roman (I à XII) occupe exactement une diapositive. Le contenu
a été **redessiné pour ce format**, pas dérivé d'une version plus longue :
quatre événements essentiels par chapitre, une portée à retenir, deux à quatre
personnages.

### Le dispositif de présentation

- **Navigation clavier** : flèches, espace, début/fin, échappement.
- **Plein écran**, **vue d'ensemble**, **écran noir**, **aide des raccourcis**.
- **Fenêtre présentateur** séparée (`/presentation/presentateur`) : diapositive
  courante, suivante, notes, chronomètre. Synchronisée avec l'écran projeté.
- **Notes imprimables** (`/presentation/notes`) : minutage, quatre champs par
  diapositive (ce que voit la classe, à dire en plus, transition, vigilance),
  ancrage Fait/Analyse avec ses sources, corrigés du quiz.
- **Quiz** : 8 questions, une par écran, réponse révélée uniquement sur action
  (Entrée ou bouton), sans score projeté.
- **Reprise de session** : la position est conservée en `sessionStorage`.

### L'isolement du deck

Les pages de présentation vivent dans un groupe de routes distinct : **aucun
en-tête, aucun pied de page, aucun lien de navigation du site** n'apparaît en
projection. Les huit URL du site restent identiques, sans régression.

---

## 2. Traçabilité du contenu

Chaque énoncé factuel porte ses sources. La règle appliquée : **un fait n'entre
que s'il est attesté par au moins deux sources indépendantes concordantes**.
Sinon il est formulé comme interprétation, assorti d'une réserve, ou retiré.

- **19 diapositives** classées « Fait », **3** classées « Analyse ».
- **Aucune citation** du roman : aucune n'a pu être vérifiée sur l'édition
  imprimée.
- **Aucune référence de page** : la pagination varie selon les éditions.
- Deux réserves sont explicitées dans les notes du présentateur : D2 (chapitre
  exact de la chaînette) et D5 (découpage saisonnier).

Le détail diapositive par diapositive se trouve dans
`docs/PHASE-2-CONTENT-TRACE.md`.

---

## 3. Lisibilité de projection

La typographie n'est pas fixée en pixels : elle suit la hauteur de l'écran.

| Écran | Corps des points | Événements de chapitre |
|---|---|---|
| Vidéoprojecteur 1920×1080 | 50 px | 45 px |
| Portable 1440×900 | 41 px | 37 px |
| Vidéoprojecteur 1280×800 | 34 px | 31 px |

Sur les écrans de projection (≥ 1024 px), une diapositive **tient dans l'écran** :
aucun défilement. Sur téléphone, où le contenu passe en colonne unique, le
défilement est autorisé pour ne rien tronquer.

Mesure du cas le plus dense : la diapositive de chapitre la plus chargée occupe
761 px sur 1010 px utiles en 1080p, soit 249 px de marge.

---

## 4. Vérifications exécutées

| Contrôle | Résultat |
|---|---|
| `npm run typecheck` | aucune erreur |
| `npm run lint` | aucun avertissement |
| `npm run build` | 17 routes statiques |
| `scripts/audit-deploiement.mjs` (Phase 1) | **96/96** |
| `scripts/audit-presentation.mjs` (deck) | **29/29** |
| `scripts/audit-typographie.mjs` (projection) | **11/11** |

Contrôles notables de l'audit du deck :

- les 25 diapositives et les 12 chapitres existent, chacun exactement une fois ;
- la répartition par partie est conforme au plan approuvé ;
- le total du minutage (14 min 45 s) correspond à la somme des diapositives ;
- le HTML projeté **ne contient aucune réponse du quiz** ;
- les corrigés **ne sont pas dans les chunks chargés au démarrage** (chargement
  différé à l'approche de la diapositive 24) ;
- aucune navigation du site dans le deck ;
- aucune citation longue du roman ;
- les pages du deck sont en `noindex`.

---

## 5. Corrections apportées pendant la phase

Trois défauts réels ont été trouvés et corrigés après une première version qui
« passait » les audits :

1. **Corrigés du quiz livrés dans le bundle initial.** Un élève ouvrant les
   outils de développement pouvait lire les réponses. Le quiz est désormais
   chargé à la demande, avec préchargement à la diapositive précédente.
2. **Contenu tronqué sur mobile.** `overflow: hidden` était appliqué à toutes
   les tailles d'écran ; en colonne unique, les chapitres étaient coupés.
3. **Titre de chapitre III erroné** (« l'enfant perdue » alors que l'enfant
   perdu est Zineb) et doublon de péripétie dans la chronologie.

S'y ajoutent deux erreurs de ma part, documentées pour mémoire :

- Une mesure erronée des blocs de chapitre (4 événements et non 6 à 8) m'a
  conduit à réduire la typographie à 1,35 rem avant de la rétablir.
- Le minutage de la partie « Thèmes » avait été ramené à 1 min par une édition
  fautive, puis rétabli à 1 min 30. Le contrôle automatique ajouté à cette
  occasion empêche la réapparition de l'écart.

---

## 6. Limites — ce qui n'a pas pu être vérifié

Cette phase a été menée **sans navigateur**. Les points suivants sont
implémentés et relus dans le code, mais **n'ont pas été exercés** :

- la navigation clavier réelle et le plein écran ;
- la synchronisation entre l'écran projeté et la fenêtre présentateur
  (`BroadcastChannel`) ;
- le rendu visuel effectif des diapositives, en particulier l'absence de
  débordement sur un vrai vidéoprojecteur ;
- l'impression papier des notes ;
- les scores Lighthouse (non mesurables dans cet environnement).

Ces points doivent être validés par un essai réel avant de considérer la phase
close. Le calcul de hauteur et les seuils typographiques sont, eux, vérifiés
automatiquement, mais ils reposent sur des estimations de largeur de caractère :
un essai à l'écran reste la référence.

---

## 7. Ce que la phase ne couvre pas

Conformément au périmètre convenu : les pages d'exploration (L'Académie,
L'Analyse, Les Chapitres, Fès, Les Personnages, Le Roman) restent en l'état de la
Phase 1. Elles sont intactes et accessibles.

Le quiz de cette phase est un quiz de classe projeté. Les trois niveaux de
difficulté (Facile / Intermédiaire / Avancé) relèvent de L'Académie, dans une
phase ultérieure.
