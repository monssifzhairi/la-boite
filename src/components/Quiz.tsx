"use client";

import { useState } from "react";
import Badge, { type BadgeVariant } from "./Badge";
import { cx } from "@/lib/format";

export type NiveauQuiz = "facile" | "intermediaire" | "avance";

const NIVEAU_LABEL: Record<NiveauQuiz, string> = {
  facile: "Facile",
  intermediaire: "Intermédiaire",
  avance: "Avancé",
};

const NIVEAU_BADGE: Record<NiveauQuiz, BadgeVariant> = {
  facile: "facile",
  intermediaire: "intermediaire",
  avance: "avance",
};

interface QuizProps {
  question: string;
  options: string[];
  niveau: NiveauQuiz;
}

/**
 * Squelette du composant de quiz (Phase 1).
 * Le moteur complet (correction, score, progression persistante)
 * sera livré en Phase 4.
 */
export default function Quiz({ question, options, niveau }: QuizProps) {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section aria-label="Question de quiz" className="rounded-lg border border-bordure bg-ivoire p-6 shadow-carte">
      <div className="mb-4 flex items-center gap-3">
        <Badge variant={NIVEAU_BADGE[niveau]}>Niveau {NIVEAU_LABEL[niveau]}</Badge>
      </div>
      <h3 className="font-display text-xl font-semibold text-bordeaux">{question}</h3>
      <div role="group" aria-label="Choix de réponse" className="mt-4 space-y-2">
        {options.map((option, index) => (
          <button
            key={`${option}-${index}`}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className={cx(
              "block w-full rounded border px-4 py-3 text-left font-body transition-colors",
              selected === index
                ? "border-or bg-or/10 text-encre"
                : "border-bordure bg-transparent text-encre-doux hover:border-or hover:text-encre"
            )}
          >
            <span className="mr-2 font-ui text-sm font-medium text-bordeaux">
              {String.fromCharCode(65 + index)}.
            </span>
            {option}
          </button>
        ))}
      </div>
      <p className="mt-4 font-ui text-sm text-encre-doux">
        La correction, le score et la progression seront disponibles avec L’Académie (Phase 4).
      </p>
    </section>
  );
}
