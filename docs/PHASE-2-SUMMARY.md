# Phase 2 — Mode Présentation

Présentation de **25 diapositives** calibrée pour **14 min 45 s** de prise de parole,
avec notes du présentateur, fenêtre de présentation et quiz de classe.

---

## Où la voir

| Page | Adresse |
|---|---|
| Lancer la présentation | https://la-boite-a-merveilles.vercel.app/presentation |
| Notes du présentateur | https://la-boite-a-merveilles.vercel.app/presentation/notes |
| Fenêtre présentateur | https://la-boite-a-merveilles.vercel.app/presentation/presentateur |

Le site complet (Phase 1, intact) est sur https://la-boite-a-merveilles.vercel.app

---

## Ce qui a été construit

### 25 diapositives, neuf parties

| Partie | Diapositives | Durée |
|---|---|---|
| Ouverture | 1–2 | 45 s |
| L'auteur et le roman | 3–4 | 1 min |
| Contexte | 5–6 | 1 min |
| Les douze chapitres | 7–18 | 6 min |
| La chronologie | 19 | 45 s |
| Personnages et relations | 20–21 | 1 min |
| Thèmes et analyse | 22–23 | 1 min 30 |
| Quiz de la classe | 24 | 2 min |
| Conclusion | 25 | 45 s |

Chaque chapitre (I à XII) occupe exactement une diapositive : quatre à cinq
événements essentiels, deux à quatre personnages, une portée à retenir.

### Le dispositif

- Navigation clavier, plein écran, vue d'ensemble, écran noir, aide.
- Fenêtre présentateur synchronisée (diapositive courante, suivante, notes, chrono).
- Notes imprimables : minutage, quatre champs par diapositive, ancrage avec sources.
- Quiz : 8 questions, réponse révélée seulement sur action, sans score projeté.
- Aucun en-tête ni pied de page en projection ; les 8 URL du site sont inchangées.

---

## Vérifications réellement exécutées

| Contrôle | Résultat |
|---|---|
| `npm run typecheck` | aucune erreur |
| `npm run lint` | aucun avertissement |
| `npm run build` | 17 routes statiques |
| `audit-deploiement.mjs` (Phase 1) | **96/96** |
| `audit-presentation.mjs` (deck) | **29/29** |
| `audit-typographie.mjs` (projection) | **11/11** |

Corps de texte mesuré : **50 px** sur un vidéoprojecteur 1080p, 41 px sur
portable 1440×900, 34 px au minimum sur 1280×800. La diapositive la plus dense
(chapitre VIII) occupe 806 px sur 1010 px utiles.

Déploiement vérifié en ligne le 3 décembre 2026 : les notes de production
affichent bien les corrections de contenu décrites ci-dessous.

---

## Quatre défauts réels trouvés et corrigés

La première version « passait » les audits. Ces quatre points ont été trouvés
en vérifiant plus loin :

1. **Les corrigés du quiz étaient dans le bundle initial.** Un élève ouvrant les
   outils de développement les lisait. Le quiz est désormais chargé à la
   demande, avec préchargement à la diapositive 23.
2. **Le contenu était tronqué sur mobile** (`overflow: hidden` appliqué partout).
   Le défilement est maintenant autorisé sous 1024 px de large.
3. **Une réserve D10 inventée sur le chapitre XI**, affirmant que les sources
   divergeaient sur « qui annonce le divorce ». Vérification faite : elles
   concordent — Salama annonce, Zhor confirme. La réserve a été supprimée.
4. **Le déménagement du msid avait été écarté à tort** du chapitre VIII, au motif
   d'une seule source. Il est en fait attesté par S4, S6, les résumés détaillés
   et le texte du chapitre : il figure désormais sur la diapositive.

Le point 3 est le plus important : une réserve doit documenter une divergence
attestée, jamais servir de précaution rhétorique.

---

## Ce qui n'a pas pu être testé

Cette phase a été menée **sans navigateur**. Ces éléments sont écrits et relus,
mais **non exercés** :

- navigation clavier réelle, plein écran ;
- synchronisation écran projeté / fenêtre présentateur (`BroadcastChannel`) ;
- rendu visuel sur un vrai vidéoprojecteur ;
- impression papier des notes ;
- scores Lighthouse.

Ils demandent un essai réel avant de considérer la phase close. Les calculs de
hauteur et les seuils typographiques sont vérifiés automatiquement, mais
reposent sur des estimations de largeur de caractère.

---

## Fichiers utiles

- `src/content/presentation/storyline.ts` — les 25 diapositives et les notes.
- `src/content/presentation/quiz-classe.ts` — les 8 questions et corrigés.
- `src/components/presentation/` — Deck, SlideView, QuizClasse, PresenterWindow…
- `docs/PHASE-2-CONTENT-TRACE.md` — traçabilité diapositive par diapositive.
- `docs/PHASE-2-REPORT.md` — rapport détaillé de la phase.
- `scripts/audit-presentation.mjs`, `scripts/audit-typographie.mjs` — contrôles.
