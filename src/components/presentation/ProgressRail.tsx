"use client";

import { DECK } from "@/content/presentation/storyline";

interface ProgressRailProps {
  index: number;
  total: number;
  partie: string;
  onPrevious: () => void;
  onNext: () => void;
  onAide: () => void;
  onPleinEcran: () => void;
  onOverview: () => void;
  onNotes: () => void;
}

/**
 * Barre de progression discrète : filet d'or proportionnel, compteur,
 * nom de la partie. Aucun menu visible pendant la projection.
 */
export default function ProgressRail({
  index,
  total,
  partie,
  onPrevious,
  onNext,
  onAide,
  onPleinEcran,
  onOverview,
  onNotes,
}: ProgressRailProps) {
  const pourcentage = ((index + 1) / total) * 100;
  const numeroPartie = DECK.parties.findIndex((p) => p.titre === partie) + 1;

  return (
    <div className="shrink-0">
      <div className="flex items-center justify-between gap-4 px-6 pt-4 pb-2 sm:px-10 lg:px-16">
        <div className="flex min-w-0 items-baseline gap-3">
          <span className="font-ui text-xs tracking-[0.2em] text-encre-doux uppercase">
            {numeroPartie > 0 ? `${numeroPartie}. ${partie}` : partie}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Commandes visibles uniquement pour la souris ; le clavier reste la voie principale. */}
          <div className="hidden items-center gap-1 opacity-0 transition-opacity hover:opacity-100 focus-within:opacity-100 lg:flex">
            <RailButton label="Diapositive précédente" onClick={onPrevious}>
              ←
            </RailButton>
            <RailButton label="Diapositive suivante" onClick={onNext}>
              →
            </RailButton>
            <RailButton label="Vue d'ensemble (O)" onClick={onOverview}>
              ⊞
            </RailButton>
            <RailButton label="Notes du présentateur (N)" onClick={onNotes}>
              ✎
            </RailButton>
            <RailButton label="Plein écran (F)" onClick={onPleinEcran}>
              ⛶
            </RailButton>
            <RailButton label="Raccourcis (?)" onClick={onAide}>
              ?
            </RailButton>
          </div>

          <span className="font-ui text-sm tabular-nums text-encre-doux">
            <span className="font-medium text-bordeaux">{index + 1}</span>
            <span className="mx-1 opacity-60">/</span>
            {total}
          </span>
        </div>
      </div>

      <div
        className="h-[3px] w-full bg-bordure/50"
        role="progressbar"
        aria-label="Progression de la présentation"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={index + 1}
      >
        <div
          className="h-full bg-or transition-[width] duration-150"
          style={{ width: `${pourcentage}%` }}
        />
      </div>
    </div>
  );
}

function RailButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="rounded px-2 py-1 font-ui text-sm text-encre-doux hover:bg-bordeaux/10 hover:text-bordeaux"
    >
      {children}
    </button>
  );
}
