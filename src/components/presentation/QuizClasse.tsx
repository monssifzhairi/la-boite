"use client";

import { useEffect, useState } from "react";
import type { Slide } from "@/content/presentation/types";
import { QUESTIONS_QUIZ } from "@/content/presentation/quiz-classe";
import { PLATES } from "@/content/presentation/plates";
import { cx } from "@/lib/format";
import Ornament from "@/components/Ornament";
import Plate from "./Plate";

interface QuizClasseProps {
  slide: Extract<Slide, { type: "quiz" }>;
}

/**
 * Quiz de classe : une question par écran.
 * La réponse n'apparaît qu'après une action explicite (Entrée ou bouton).
 * Aucune minuterie, aucun score projeté.
 */
export default function QuizClasse({ slide }: QuizClasseProps) {
  const [num, setNum] = useState(0);
  const [revele, setRevele] = useState(false);

  const question = QUESTIONS_QUIZ[num];
  const derniere = num === QUESTIONS_QUIZ.length - 1;

  // Révélation au clavier : Entrée ou Q.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Enter" || e.key === "q" || e.key === "Q") {
        e.preventDefault();
        if (!revele) setRevele(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [revele]);

  function suivante() {
    if (derniere) return;
    setNum((n) => n + 1);
    setRevele(false);
  }

  function precedente() {
    if (num === 0) return;
    setNum((n) => n - 1);
    setRevele(false);
  }

  const planche = PLATES[slide.id];

  return (
    <article className="flex w-full max-w-[104rem] items-center gap-8 py-4 lg:gap-14">
      <div className="min-w-0 flex-1">
        <QuizCorps
          slide={slide}
          num={num}
          revele={revele}
          derniere={derniere}
          question={question}
          onRevele={() => setRevele(true)}
          onPrecedente={precedente}
          onSuivante={suivante}
        />
      </div>
      {planche ? (
        // planche de manuel, en marge : l'atmosphère de la salle sans
        // jamais gêner la lecture des questions
        <Plate
          plate={planche}
          numero={String(slide.numero).padStart(2, "0")}
          className="hidden w-[26rem] shrink-0 xl:flex"
        />
      ) : null}
    </article>
  );
}

/** Corps du quiz : en-tête, question, propositions, corrigé. */
function QuizCorps({
  slide,
  num,
  revele,
  derniere,
  question,
  onRevele,
  onPrecedente,
  onSuivante,
}: {
  slide: Extract<Slide, { type: "quiz" }>;
  num: number;
  revele: boolean;
  derniere: boolean;
  question: (typeof QUESTIONS_QUIZ)[number];
  onRevele: () => void;
  onPrecedente: () => void;
  onSuivante: () => void;
}) {
  return (
    <div className="flex w-full flex-col">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Ornament className="text-or-profond" />
          <p className="font-ui text-sm tracking-[0.3em] text-or-profond uppercase">
            Quiz · {num + 1} / {QUESTIONS_QUIZ.length}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrecedente}
            disabled={num === 0}
            className="rounded border border-bordure px-3 py-1.5 font-ui text-sm text-encre-doux disabled:opacity-30"
          >
            ← Précédente
          </button>
          <button
            type="button"
            onClick={onSuivante}
            disabled={derniere}
            className="rounded border border-bordure px-3 py-1.5 font-ui text-sm text-encre-doux disabled:opacity-30"
          >
            Suivante →
          </button>
        </div>
      </header>

      <p className="mt-6 font-ui text-[0.68rem] tracking-[0.28em] text-encre-doux uppercase">
        {slide.titre}
      </p>
      <h2 className="mt-2 font-display text-3xl leading-tight font-bold text-bordeaux lg:text-4xl">
        {question.question}
      </h2>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {question.propositions.map((prop, i) => {
          const bonne = i === question.bonneReponse;
          const etat = revele ? (bonne ? "bonne" : "neutre") : "attente";
          return (
            <li key={i}>
              <div
                className={cx(
                  "flex min-h-[4.5rem] items-center gap-4 rounded-lg border px-5 py-4",
                  etat === "bonne" && revele
                    ? "border-emeraude bg-emeraude/10"
                    : "border-bordure bg-ivoire"
                )}
              >
                <span
                  className={cx(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-ui text-base font-medium",
                    revele && bonne
                      ? "bg-emeraude text-ivoire"
                      : "bg-ivoire-fonce text-bordeaux"
                  )}
                >
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="font-body text-xl leading-snug text-encre lg:text-2xl">
                  {prop}
                </span>
                {revele && bonne ? (
                  <span className="ml-auto font-ui text-sm font-medium text-emeraude">✓</span>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 border-t border-bordure pt-4">
        {revele ? (
          <div aria-live="polite">
            <p className="font-body text-lg text-encre lg:text-xl">
              <span className="font-ui text-sm tracking-[0.2em] text-emeraude uppercase">
                Réponse&nbsp;:{" "}
              </span>
              {question.corrige}
            </p>
            <p className="mt-2 font-ui text-xs text-encre-doux">
              Sources : {question.sources.join(", ")}
              {question.reserve ? ` — ${question.reserve}` : ""}
            </p>
          </div>
        ) : (
          <button
            type="button"
            onClick={onRevele}
            className="rounded bg-bordeaux px-5 py-2.5 font-ui font-medium text-ivoire hover:bg-bordeaux-fonce"
          >
            Révéler la réponse (Entrée)
          </button>
        )}
      </div>

      <p className="mt-4 font-ui text-xs text-encre-doux">{slide.chapeau}</p>
    </div>
  );
}
