import type { Slide } from "@/content/presentation/types";
import { cx } from "@/lib/format";
import Ornament from "@/components/Ornament";
import { toRoman } from "@/lib/format";

interface SlideViewProps {
  slide: Slide;
  index: number;
  total: number;
}

const NUM = (n: number) => String(n).padStart(2, "0");

/** Rendu d'une diapositive selon son type. Typographie calibrée pour la projection. */
export default function SlideView({ slide }: SlideViewProps) {
  if (slide.type === "seuil") {
    return <SlideSeuilView slide={slide} />;
  }

  if (slide.type === "chapitre") {
    return <SlideChapitreView slide={slide} />;
  }

  if (slide.type === "contenu") {
    return <SlideContenuView slide={slide} />;
  }

  return null;
}

/* -------------------------------------------------------------------- */
/* Diapositive de contenu courant                                        */
/* -------------------------------------------------------------------- */
function SlideContenuView({ slide }: { slide: Extract<Slide, { type: "contenu" }> }) {
  return (
    <article className="flex w-full max-w-6xl flex-col justify-center py-6">
      <header className="max-w-4xl">
        <p className="font-ui text-sm tracking-[0.3em] text-or-profond uppercase">{slide.partie}</p>
        <h2 className="mt-3 font-display text-5xl leading-[1.08] font-bold text-bordeaux lg:text-6xl">
          {slide.titre}
        </h2>
        {slide.chapeau ? (
          <p className="mt-5 max-w-3xl font-body text-[1.7rem] leading-snug text-encre-doux lg:text-[1.9rem]">
            {slide.chapeau}
          </p>
        ) : null}
      </header>

      <ul className="mt-9 grid max-w-5xl gap-x-12 gap-y-5 sm:grid-cols-2">
        {slide.points.map((point, i) => (
          <li key={i} className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className={cx(
                "mt-3 h-2.5 w-2.5 shrink-0 rotate-45",
                point.interpretation ? "bg-or-profond/70" : "bg-bordeaux"
              )}
            />
            <span className="font-body text-[1.75rem] leading-snug text-encre lg:text-[2rem]">
              {point.texte}
            </span>
          </li>
        ))}
      </ul>

      <AncrageLigne ancrage={slide.ancrage} />
    </article>
  );
}

/* -------------------------------------------------------------------- */
/* Diapositive de chapitre                                               */
/* -------------------------------------------------------------------- */
function SlideChapitreView({ slide }: { slide: Extract<Slide, { type: "chapitre" }> }) {
  return (
    <article className="flex w-full max-w-7xl flex-col justify-center py-4">
      <header>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-sm bg-bordeaux px-3 py-1 font-ui text-base font-medium tracking-[0.2em] text-ivoire uppercase">
            Chapitre {toRoman(slide.chapitre)}
          </span>
          <span className="font-ui text-sm tracking-[0.2em] text-encre-doux uppercase">
            {slide.sousTitre}
          </span>
        </div>
        <h2 className="mt-3 font-display text-4xl leading-tight font-bold text-bordeaux lg:text-5xl">
          {slide.titre.replace(/^Chapitre [IVX]+ — /, "")}
        </h2>
        {slide.chapeau ? (
          <p className="mt-3 max-w-4xl font-body text-[1.45rem] leading-snug text-encre-doux lg:text-[1.6rem]">
            {slide.chapeau}
          </p>
        ) : null}
      </header>

      <div className="mt-6 grid flex-1 gap-6 lg:grid-cols-[2fr_1fr]">
        <section aria-labelledby={`ev-${slide.id}`}>
          <h3
            id={`ev-${slide.id}`}
            className="font-ui text-xs font-medium tracking-[0.25em] text-or-profond uppercase"
          >
            Ce qui se passe
          </h3>
          <ol data-chapitre-evenements className="mt-3 space-y-2.5">
            {slide.evenements.map((ev, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 min-w-6 font-display text-lg font-bold text-or-profond"
                >
                  {i + 1}.
                </span>
                <span className="font-body text-[1.7rem] leading-snug text-encre lg:text-[2.2rem]">{ev}</span>
              </li>
            ))}
          </ol>
        </section>

        <aside className="flex flex-col gap-4 border-l-0 lg:border-l lg:border-bordure lg:pl-6">
          <div>
            <h3 className="font-ui text-xs font-medium tracking-[0.25em] text-or-profond uppercase">
              Personnages
            </h3>
            <p className="mt-2 font-body text-[1.35rem] leading-snug text-encre-doux">
              {slide.personnages.join(" · ")}
            </p>
          </div>
          <div className="rounded border border-bordure bg-ivoire-fonce/70 px-4 py-3">
            <h3 className="font-ui text-xs font-medium tracking-[0.25em] text-bordeaux uppercase">
              À retenir
            </h3>
            <p className="mt-2 font-body text-[1.35rem] leading-snug text-encre">{slide.portee}</p>
          </div>
        </aside>
      </div>

      <AncrageLigne ancrage={slide.ancrage} />
    </article>
  );
}

/* -------------------------------------------------------------------- */
/* Diapositive de seuil (ouverture / conclusion)                         */
/* -------------------------------------------------------------------- */
function SlideSeuilView({ slide }: { slide: Extract<Slide, { type: "seuil" }> }) {
  const ouverture = slide.variante === "ouverture";
  return (
    <article
      className={cx(
        "flex w-full flex-1 flex-col items-center justify-center text-center",
        ouverture ? "-mx-6 -my-4 px-6 py-16 sm:-mx-10 lg:-mx-16" : "py-10"
      )}
      style={
        ouverture
          ? { background: "var(--color-bordeaux)", color: "var(--color-ivoire)" }
          : undefined
      }
    >
      <Ornament className={ouverture ? "text-or" : "text-or-profond"} />
      <h2
        className={cx(
          "mt-8 max-w-5xl font-display leading-[1.05] font-bold",
          ouverture ? "text-6xl text-ivoire sm:text-7xl lg:text-8xl" : "text-5xl text-bordeaux lg:text-6xl"
        )}
      >
        {slide.titre}
      </h2>
      <ul className="mt-10 space-y-3">
        {slide.lignes.map((ligne, i) => (
          <li
            key={i}
            className={cx(
              "font-body text-xl sm:text-2xl",
              ouverture ? "text-ivoire/80" : "text-encre-doux",
              i === slide.lignes.length - 1 && "font-ui text-base tracking-[0.2em] uppercase opacity-80"
            )}
          >
            {ligne}
          </li>
        ))}
      </ul>
    </article>
  );
}

/* -------------------------------------------------------------------- */
/* Ligne d'ancrage : faits, sources, réserve                             */
/* -------------------------------------------------------------------- */
function AncrageLigne({
  ancrage,
}: {
  ancrage: { nature: "fait" | "analyse"; sources: string[]; reserve?: string };
}) {
  return (
    <footer className="mt-6 border-t border-bordure pt-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span
          className={cx(
            "rounded-sm px-2 py-0.5 font-ui text-[0.7rem] font-medium tracking-[0.18em] uppercase",
            ancrage.nature === "fait"
              ? "bg-emeraude text-ivoire"
              : "bg-bordeaux text-ivoire"
          )}
        >
          {ancrage.nature === "fait" ? "Fait" : "Analyse"}
        </span>
        {ancrage.sources.length > 0 ? (
          <span className="font-ui text-xs tracking-wide text-encre-doux">
            Sources : {ancrage.sources.join(", ")}
          </span>
        ) : null}
        {ancrage.reserve ? (
          <span className="font-ui text-xs text-encre-doux italic">{ancrage.reserve}</span>
        ) : null}
      </div>
    </footer>
  );
}

export { NUM };
