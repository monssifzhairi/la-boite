"use client";

import type { Slide } from "@/content/presentation/types";
import { toRoman } from "@/lib/format";
import { cx } from "@/lib/format";

interface OverviewProps {
  slides: Slide[];
  index: number;
  onSelect: (n: number) => void;
  onClose: () => void;
}

/** Vue d'ensemble (touche O) : grille des 25 diapositives, groupées par partie. */
export default function Overview({ slides, index, onSelect, onClose }: OverviewProps) {
  const parties = Array.from(new Set(slides.map((s) => s.partie)));

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-cedre p-6 text-ivoire sm:p-10"
      role="dialog"
      aria-modal="true"
      aria-label="Vue d'ensemble des diapositives"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-3xl font-bold">Vue d&apos;ensemble</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-ivoire/30 px-4 py-1.5 font-ui text-sm hover:bg-ivoire/10"
          >
            Fermer (O)
          </button>
        </div>

        {parties.map((partie) => {
          const items = slides.filter((s) => s.partie === partie);
          return (
            <section key={partie} className="mt-8">
              <h3 className="font-ui text-xs tracking-[0.3em] text-or-doux uppercase">{partie}</h3>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                {items.map((slide) => {
                  const n = slides.indexOf(slide);
                  const actif = n === index;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => onSelect(n)}
                      className={cx(
                        "rounded border p-3 text-left transition-colors",
                        actif
                          ? "border-or bg-or/15"
                          : "border-ivoire/15 bg-ivoire/5 hover:border-or/60 hover:bg-ivoire/10"
                      )}
                    >
                      <span className="font-ui text-xs text-ivoire/50">
                        {String(n + 1).padStart(2, "0")}
                        {slide.type === "chapitre" ? ` · ch. ${toRoman(slide.chapitre)}` : ""}
                      </span>
                      <span className="mt-1 block font-display text-base leading-tight font-semibold">
                        {slide.titre}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
