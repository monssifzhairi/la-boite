"use client";

import { useEffect, useRef, useState } from "react";
import { DECK } from "@/content/presentation/storyline";
import type { Slide } from "@/content/presentation/types";
import { cx } from "@/lib/format";

/**
 * Fenêtre du présentateur.
 * Reçoit la diapositive courante par BroadcastChannel et peut piloter le deck.
 * Ne projette jamais les notes : cette page est destinée à l'écran du professeur.
 */
export default function PresenterWindow() {
  const [index, setIndex] = useState(0);
  const [connecte, setConnecte] = useState(false);
  const [chrono, setChrono] = useState(0);
  const [enMarche, setEnMarche] = useState(false);
  const canalRef = useRef<BroadcastChannel | null>(null);

  const slides = DECK.slides;
  const courante: Slide | undefined = slides[index];
  const suivante: Slide | undefined = slides[index + 1];

  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    const canal = new BroadcastChannel("bam-presentation");
    canalRef.current = canal;
    canal.onmessage = (msg) => {
      if (msg.data?.type === "slide" && typeof msg.data.index === "number") {
        setIndex(msg.data.index);
        setConnecte(true);
      }
    };
    // Signale au deck que la fenêtre est prête à recevoir l'état.
    canal.postMessage({ type: "commande", action: "demande" });
    return () => canal.close();
  }, []);

  useEffect(() => {
    if (!enMarche) return;
    const t = window.setInterval(() => setChrono((c) => c + 1), 1000);
    return () => window.clearInterval(t);
  }, [enMarche]);

  function commander(action: "suivant" | "precedent") {
    canalRef.current?.postMessage({ type: "commande", action });
  }

  function sauter(n: number) {
    canalRef.current?.postMessage({ type: "commande", index: n });
    setIndex(n);
  }

  const minutes = String(Math.floor(chrono / 60)).padStart(2, "0");
  const secondes = String(chrono % 60).padStart(2, "0");

  return (
    <div className="flex min-h-screen flex-col bg-cedre text-ivoire">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ivoire/15 px-6 py-3">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-xl font-bold">Notes du présentateur</span>
          <span className="font-ui text-xs tracking-wider text-ivoire/50 uppercase">
            {DECK.titre} · écran privé
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span
            className={cx(
              "font-ui text-xs tracking-wider uppercase",
              connecte ? "text-emeraude-clair" : "text-or-doux"
            )}
          >
            {connecte ? "● Synchronisé" : "○ En attente du deck"}
          </span>
          <div className="flex items-center gap-2">
            <span className="font-ui text-lg tabular-nums">{minutes}:{secondes}</span>
            <button
              type="button"
              onClick={() => setEnMarche((v) => !v)}
              className="rounded border border-ivoire/25 px-2 py-1 font-ui text-xs hover:bg-ivoire/10"
            >
              {enMarche ? "Pause" : "Démarrer"}
            </button>
            <button
              type="button"
              onClick={() => {
                setChrono(0);
                setEnMarche(false);
              }}
              className="rounded border border-ivoire/25 px-2 py-1 font-ui text-xs hover:bg-ivoire/10"
            >
              RàZ
            </button>
          </div>
        </div>
      </header>

      <div className="grid flex-1 gap-0 lg:grid-cols-[1fr_320px]">
        <main className="px-6 py-5">
          {courante ? (
            <>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-display text-3xl font-bold text-or-doux">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h1 className="font-display text-2xl font-semibold">{courante.titre}</h1>
                <span className="font-ui text-xs tracking-wider text-ivoire/50 uppercase">
                  {courante.partie}
                  {courante.note.duree ? ` · ${courante.note.duree}` : ""}
                </span>
              </div>

              <dl className="mt-5 space-y-3">
                <div className="rounded border border-ivoire/10 bg-ivoire/5 p-3">
                  <dt className="font-ui text-[0.68rem] tracking-[0.2em] text-ivoire uppercase opacity-60">
                    Ce que voit la classe
                  </dt>
                  <dd className="mt-1 font-body text-sm text-ivoire/85">{courante.note.audience}</dd>
                </div>
                <div className="rounded border border-ivoire/10 bg-ivoire/5 p-3">
                  <dt className="font-ui text-[0.68rem] tracking-[0.2em] uppercase opacity-60">
                    À dire en plus
                  </dt>
                  <dd className="mt-1 font-body text-base leading-relaxed text-ivoire">
                    {courante.note.developpement}
                  </dd>
                </div>
                <div className="rounded border border-or/30 bg-or/10 p-3">
                  <dt className="font-ui text-[0.68rem] tracking-[0.2em] text-or-doux uppercase">
                    Transition
                  </dt>
                  <dd className="mt-1 font-body text-base text-ivoire italic">
                    {courante.note.transition}
                  </dd>
                </div>
                {courante.note.vigilance ? (
                  <div className="rounded border border-bordeaux/60 bg-bordeaux/30 p-3">
                    <dt className="font-ui text-[0.68rem] tracking-[0.2em] text-or-doux uppercase">
                      Vigilance
                    </dt>
                    <dd className="mt-1 font-body text-sm text-ivoire/90">
                      {courante.note.vigilance}
                    </dd>
                  </div>
                ) : null}
              </dl>

              <div className="mt-5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => commander("precedent")}
                  className="rounded border border-ivoire/25 px-4 py-2 font-ui text-sm hover:bg-ivoire/10"
                >
                  ← Précédente
                </button>
                <button
                  type="button"
                  onClick={() => commander("suivant")}
                  className="rounded bg-or px-4 py-2 font-ui text-sm font-medium text-encre hover:bg-or-doux"
                >
                  Suivante →
                </button>
                <a
                  href="/presentation/notes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto font-ui text-xs text-ivoire/60 underline hover:text-or"
                >
                  Version imprimable
                </a>
              </div>
            </>
          ) : null}
        </main>

        <aside className="border-t border-ivoire/15 px-4 py-5 lg:border-t-0 lg:border-l">
          <p className="font-ui text-[0.68rem] tracking-[0.2em] text-ivoire uppercase opacity-60">
            Diapositive suivante
          </p>
          <div className="mt-2 rounded border border-ivoire/10 bg-ivoire/5 p-3">
            <p className="font-ui text-xs text-ivoire/50">
              {suivante ? String(index + 2).padStart(2, "0") : "—"}
            </p>
            <p className="mt-1 font-display text-lg leading-tight font-semibold">
              {suivante ? suivante.titre : "Fin de la présentation"}
            </p>
          </div>

          <p className="mt-6 font-ui text-[0.68rem] tracking-[0.2em] uppercase opacity-60">
            Aller à
          </p>
          <div className="mt-2 grid grid-cols-5 gap-1">
            {slides.map((s, n) => (
              <button
                key={s.id}
                type="button"
                onClick={() => sauter(n)}
                aria-label={`Aller à la diapositive ${n + 1} : ${s.titre}`}
                className={cx(
                  "rounded py-1 font-ui text-xs tabular-nums",
                  n === index
                    ? "bg-or text-encre"
                    : "bg-ivoire/10 text-ivoire/70 hover:bg-ivoire/20"
                )}
              >
                {n + 1}
              </button>
            ))}
          </div>

          <p className="mt-6 font-body text-xs leading-relaxed text-ivoire/50">
            Cette fenêtre est privée : elle n&apos;est jamais projetée. Laissez-la sur votre écran,
            projetez l&apos;autre.
          </p>
        </aside>
      </div>
    </div>
  );
}
