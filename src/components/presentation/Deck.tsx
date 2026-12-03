"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Slide } from "@/content/presentation/types";
import { DECK } from "@/content/presentation/storyline";
import SlideView from "./SlideView";
import ProgressRail from "./ProgressRail";
import Overview from "./Overview";
import dynamic from "next/dynamic";

/**
 * Le quiz n'est livré qu'à l'approche de la diapositive 24 : les corrigés ne
 * figurent pas dans le bundle initial de la projection. Le préchargement est
 * déclenché à la diapositive précédente, et un état d'attente sobre couvre le
 * temps de chargement pour ne jamais projeter un écran vide.
 */
const QuizClasse = dynamic(() => import("./QuizClasse"), {
  ssr: false,
  loading: () => (
    <div className="flex w-full flex-col items-center justify-center text-center">
      <p className="font-ui text-base tracking-[0.3em] text-or-profond uppercase">
        Quiz de la classe
      </p>
      <p className="mt-4 font-body text-2xl text-encre-doux">Préparation des questions…</p>
    </div>
  ),
});
import { cx } from "@/lib/format";

const STORAGE_KEY = "bam-presentation-index";

interface DeckProps {
  /** Mode « garde » : affiche l'écran de lancement au lieu de la diapositive 1. */
  initialGarde?: boolean;
}

/**
 * Moteur de présentation.
 * Navigation clavier, plein écran, progression, vue d'ensemble, quiz.
 * Aucune bibliothèque externe : état local + événements clavier.
 */
export default function Deck({ initialGarde = true }: DeckProps) {
  const slides = DECK.slides;
  const total = slides.length;

  // Restauration de la position après un rechargement accidentel :
  // effectuée à l'initialisation, sans effet ni rendu en cascade.
  const [positionInitiale] = useState(() => {
    if (!initialGarde || typeof window === "undefined") return { garde: initialGarde, index: 0 };
    const sauve = sessionStorage.getItem(STORAGE_KEY);
    if (sauve) {
      const n = Number.parseInt(sauve, 10);
      if (Number.isInteger(n) && n >= 0 && n < DECK.slides.length) {
        return { garde: false, index: n };
      }
    }
    return { garde: initialGarde, index: 0 };
  });

  const [garde, setGarde] = useState(positionInitiale.garde);
  const [index, setIndex] = useState(positionInitiale.index);
  const [aide, setAide] = useState(false);
  const [overview, setOverview] = useState(false);
  const [noir, setNoir] = useState(false);
  const [notesOuvertes, setNotesOuvertes] = useState(false);
  const notesRef = useRef<Window | null>(null);

  // Mémorisation de la position courante.
  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, String(index));
  }, [index]);

  const aller = useCallback(
    (n: number) => {
      setIndex((prev) => Math.min(total - 1, Math.max(0, typeof n === "number" ? n : prev)));
      setNoir(false);
    },
    [total]
  );

  const suivant = useCallback(() => aller(index + 1), [aller, index]);
  const precedent = useCallback(() => aller(index - 1), [aller, index]);

  const basculerPleinEcran = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Le navigateur peut refuser (politique de sécurité, iframe) : on ignore.
    }
  }, []);

  const ouvrirNotes = useCallback(() => {
    if (notesRef.current && !notesRef.current.closed) {
      notesRef.current.focus();
      return;
    }
    // Ouverture dans une fenêtre séparée, déclenchée par une action utilisateur.
    const fenetre = window.open(
      "/presentation/presentateur",
      "bam-notes",
      "width=1000,height=820,menubar=no,toolbar=no"
    );
    if (fenetre) {
      notesRef.current = fenetre;
      setNotesOuvertes(true);
    }
  }, []);

  // Raccourcis clavier.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const cible = event.target as HTMLElement | null;
      if (cible && (cible.tagName === "INPUT" || cible.tagName === "TEXTAREA")) return;

      switch (event.key) {
        case "ArrowRight":
        case "ArrowDown":
        case " ":
        case "PageDown":
          event.preventDefault();
          if (garde) setGarde(false);
          else if (!overview) suivant();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          event.preventDefault();
          if (!overview) precedent();
          break;
        case "Home":
          event.preventDefault();
          aller(0);
          setGarde(false);
          break;
        case "End":
          event.preventDefault();
          aller(total - 1);
          setGarde(false);
          break;
        case "Escape":
          if (overview) setOverview(false);
          else if (aide) setAide(false);
          else if (noir) setNoir(false);
          else if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
          } else if (!garde) setGarde(true);
          break;
        case "f":
        case "F":
          basculerPleinEcran();
          break;
        case "n":
        case "N":
          ouvrirNotes();
          break;
        case "o":
        case "O":
          setOverview((v) => !v);
          break;
        case "?":
          setAide((v) => !v);
          break;
        case "b":
        case "B":
        case ".":
          setNoir((v) => !v);
          break;
        default:
          if (/^[1-9]$/.test(event.key)) {
            const partie = Number.parseInt(event.key, 10);
            const cibleSlide = slides.findIndex((s) => s.partie === DECK.parties[partie - 1]?.titre);
            if (cibleSlide >= 0) {
              aller(cibleSlide);
              setGarde(false);
            }
          }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aller, aide, basculerPleinEcran, garde, noir, overview, ouvrirNotes, precedent, suivant, slides, total]);

  // Précharge le quiz une diapositive avant, pour que la 24 s'affiche
  // instantanément en projection (le corrigé reste hors du bundle initial).
  useEffect(() => {
    const indexQuiz = slides.findIndex((s) => s.type === "quiz");
    if (indexQuiz === -1) return;
    if (index === indexQuiz - 1 || index === indexQuiz) {
      void import("./QuizClasse");
    }
  }, [index, slides]);

  // Diffuse la diapositive courante à la fenêtre présentateur.
  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    const canal = new BroadcastChannel("bam-presentation");
    canal.postMessage({ type: "slide", index });
    return () => canal.close();
  }, [index]);

  // Écoute les commandes envoyées par la fenêtre présentateur.
  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    const canal = new BroadcastChannel("bam-presentation");
    canal.onmessage = (msg) => {
      if (msg.data?.type === "commande") {
        if (msg.data.action === "suivant") suivant();
        if (msg.data.action === "precedent") precedent();
        if (typeof msg.data.index === "number") aller(msg.data.index);
      }
    };
    return () => canal.close();
  }, [aller, precedent, suivant]);

  const slideCourante: Slide | undefined = slides[index];
  const partie = useMemo(() => slideCourante?.partie ?? "", [slideCourante]);

  if (!slideCourante) return null;

  return (
    <>
      {garde ? (
        <Garde onStart={() => setGarde(false)} onNotes={ouvrirNotes} />
      ) : (
        <>
          <ProgressRail
            index={index}
            total={total}
            partie={partie}
            onPrevious={precedent}
            onNext={suivant}
            onAide={() => setAide(true)}
            onPleinEcran={basculerPleinEcran}
            onOverview={() => setOverview(true)}
            onNotes={ouvrirNotes}
          />

          <main
            id="contenu"
            className={cx(
              "relative flex flex-1 items-stretch justify-center px-6 py-4 sm:px-10 lg:px-16",
              noir && "invisible"
            )}
            aria-live="polite"
          >
            {slideCourante.type === "quiz" ? (
              <QuizClasse slide={slideCourante} />
            ) : (
              <SlideView slide={slideCourante} index={index} total={total} />
            )}
          </main>

          {/* Zones de clic pour la souris ou le tactile. */}
          <button
            type="button"
            aria-label="Diapositive précédente"
            onClick={precedent}
            className="fixed inset-y-0 left-0 w-1/6 cursor-w-resize opacity-0"
            tabIndex={-1}
          />
          <button
            type="button"
            aria-label="Diapositive suivante"
            onClick={suivant}
            className="fixed inset-y-0 right-0 w-1/6 cursor-e-resize opacity-0"
            tabIndex={-1}
          />

          {noir ? (
            <div className="fixed inset-0 z-40 bg-encre" aria-hidden="true" />
          ) : null}

          {overview ? (
            <Overview
              slides={slides}
              index={index}
              onSelect={(n) => {
                aller(n);
                setOverview(false);
              }}
              onClose={() => setOverview(false)}
            />
          ) : null}

          {aide ? <Aide onClose={() => setAide(false)} /> : null}

          {notesOuvertes ? (
            <p className="fixed bottom-3 left-1/2 z-30 -translate-x-1/2 rounded bg-cedre px-3 py-1 font-ui text-xs text-ivoire/80">
              Fenêtre présentateur ouverte — touche N pour la retrouver
            </p>
          ) : null}
        </>
      )}
    </>
  );
}

/* -------------------------------------------------------------------- */
/* Écran de garde                                                        */
/* -------------------------------------------------------------------- */
function Garde({ onStart, onNotes }: { onStart: () => void; onNotes: () => void }) {
  return (
    <main id="contenu" className="flex flex-1 items-center justify-center bg-bordeaux px-6 py-16 text-ivoire">
      <div className="w-full max-w-4xl text-center">
        <p className="font-ui text-sm tracking-[0.35em] text-or-doux uppercase">
          Mode présentation · 25 diapositives · 15 minutes
        </p>
        <h1 className="mt-6 font-display text-6xl font-bold sm:text-7xl lg:text-8xl">
          La Boîte à Merveilles
        </h1>
        <p className="mt-4 font-body text-xl text-ivoire/85">Ahmed Sefrioui · 1954</p>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onStart}
            className="rounded bg-or px-8 py-4 font-ui text-lg font-medium text-encre transition-colors hover:bg-or-doux"
          >
            Commencer la présentation
          </button>
          <button
            type="button"
            onClick={onNotes}
            className="rounded border border-ivoire/30 px-6 py-4 font-ui text-base text-ivoire transition-colors hover:bg-ivoire/10"
          >
            Ouvrir les notes du présentateur
          </button>
        </div>

        <dl className="mt-14 grid gap-4 text-left sm:grid-cols-3">
          {[
            ["Flèches", "Avancer et reculer"],
            ["F", "Plein écran"],
            ["N", "Notes du présentateur"],
            ["O", "Vue d'ensemble"],
            ["B", "Écran noir"],
            ["?", "Tous les raccourcis"],
          ].map(([touche, action]) => (
            <div key={touche} className="rounded border border-ivoire/15 bg-ivoire/5 px-4 py-3">
              <dt className="font-ui text-sm font-medium text-or-doux">{touche}</dt>
              <dd className="font-body text-sm text-ivoire/80">{action}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-10 font-ui text-xs text-ivoire/50">
          Ouvre une fenêtre séparée pour tes notes : l’écran projeté reste propre.
        </p>
      </div>
    </main>
  );
}

/* -------------------------------------------------------------------- */
/* Aide-mémoire des raccourcis                                           */
/* -------------------------------------------------------------------- */
function Aide({ onClose }: { onClose: () => void }) {
  const raccourcis: Array<[string, string]> = [
    ["→ ↓ Espace", "Diapositive suivante"],
    ["← ↑", "Diapositive précédente"],
    ["Début / Fin", "Première / dernière diapositive"],
    ["F", "Plein écran"],
    ["N", "Notes du présentateur"],
    ["O", "Vue d'ensemble"],
    ["B ou .", "Écran noir"],
    ["1 – 9", "Aller à une partie"],
    ["Échap", "Quitter le plein écran, puis la présentation"],
    ["?", "Fermer cette aide"],
  ];
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-encre/85 p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Raccourcis clavier"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-lg border border-or/40 bg-cedre p-8 text-ivoire"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-display text-3xl font-bold">Raccourcis clavier</h2>
        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
          {raccourcis.map(([touche, action]) => (
            <div key={touche} className="flex items-baseline gap-3">
              <dt className="min-w-28 rounded bg-ivoire/10 px-2 py-0.5 font-ui text-sm text-or-doux">
                {touche}
              </dt>
              <dd className="font-body text-base text-ivoire/85">{action}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={onClose}
          className="mt-8 rounded bg-or px-5 py-2 font-ui font-medium text-encre"
        >
          Fermer
        </button>
      </div>
    </div>
  );
}
