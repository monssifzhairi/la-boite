# Vérification des sources — 3 décembre 2026

Ce document enregistre le résultat du test réel de chacun des 18 liens du registre
(`src/content/sources.ts`). Il est la trace de la vérification demandée en Phase 1 :
« la page des sources doit contenir des références réelles, vérifiables, avec des liens
fonctionnels ».

## Méthode

Chaque URL a été ouverte le 3 décembre 2026 et son contenu contrôlé (titre, nature du
document, conformité aux faits du site). Le **statut d'accès** décrit ce qu'un visiteur
rencontre réellement en cliquant :

| Statut | Signification |
| --- | --- |
| **Libre** | S'ouvre directement, sans compte ni vérification. |
| **Compte** | Le document est hébergé sur une plateforme qui demande un compte (Scribd, Studocu). |
| **Vérification** | Protection anti-robot (CrowdSec) à franchir automatiquement. |
| **Session Google** | Contenu hébergé sur Google Sites ; l'accès demande parfois une session Google. |

## Résultats

| Code | Source | Statut | Vérification du contenu |
| --- | --- | --- | --- |
| S1 | Wikipédia FR — *La Boîte à merveilles* | Libre | Page lue intégralement : édition Seuil 1954, personnages, résumé. |
| S2 | Wikipédia EN — *La Boîte à merveilles* | Libre | Page lue : 184 pp., Mosaïques ternies (1932), usage au baccalauréat, résumé détaillé chapitre par chapitre. |
| S3 | Programme français (Google Sites) | Session Google | Réponse « Sign in to continue to Google Drive » : contenu inaccessible sans session. Source conservée pour la traçabilité, mais **non vérifiable automatiquement**. |
| S4 | MasterCours | Libre | Résumé chapitre par chapitre accessible. |
| S5 | Scribd | Compte | Document existant ; lecture soumise à compte. |
| S6 | Prof Samad | Libre | Fiche lue : liste des objets de la boîte, structure, déclencheur, dénouement. |
| S7 | Dreamjob (PDF) | Libre | Analyse de l'incipit et du temps. |
| S8 | Français Lycée Marrakech 2 | Session Google | Même limitation que S3. |
| S9 | Kezakoo (PDF) | Libre | Fiche technique accessible. |
| S10 | Riwaya | Libre | Article long lu : analyse, contexte, critique. |
| S11 | Le Monde (archives) | Libre | Nécrologie accessible, titre « Ahmed Sefrioui ». |
| S12 | Le Figaro / Evene | Libre | Biographie lue : naissance 1915, décès 25/02/2004, Grand Prix littéraire du Maroc 1949, film de 1994. |
| S13 | Liqae Magazine | Libre | Portrait et réception critique. |
| S14 | Prof. El Arfani (e-monsite) | Libre | Analyse de l'incipit et de l'excipit. |
| S15 | Bac SMB (CanalBlog) | Vérification | Page renvoyée : « CrowdSec Challenge ». Inaccessible sans franchir le contrôle. |
| S16 | Studocu | Compte | Document existant ; lecture soumise à compte. |
| S17 | Eyrolles | Libre | Fiche produit lue : Éditions du Seuil, réédition numérique. |
| S18 | Goodreads | Libre | Liste des éditions et ISBN. |

## Bilan

- **13 sources librement consultables** (S1, S2, S4, S6, S7, S9, S10, S11, S12, S13, S14, S17, S18).
- **5 accès restreints** : S5 et S16 (compte), S15 (anti-robot), S3 et S8 (session Google).
- Aucun lien mort n'a été constaté : les 18 URL répondent.

## Conséquences éditoriales

1. La page « À propos et sources » affiche désormais une colonne **Accès** pour que
   l'élève sache à quoi s'attendre avant de cliquer — aucune promesse trompeuse.
2. Les faits initialement adossés à S3 ont été recoupés avec **S2**, qui donne un résumé
   chapitre par chapitre librement accessible. La colonne « Sources » de la traçabilité
   ne cite donc plus S3 comme preuve unique.
3. S1 ne fournit pas la liste détaillée des objets de la boîte : la divergence D3 a été
   réécrite pour citer **S6**, dont la liste a été lue directement.
4. **Limite de l'environnement d'agent** : le bac à sable n'a pas d'accès réseau sortant
   général, ce qui a empêché la mesure Lighthouse automatisée. Les vérifications HTML,
   SEO, accessibilité et performance ont été réalisées autrement (voir le rapport de
   Phase 1).
