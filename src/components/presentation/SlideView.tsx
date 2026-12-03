import type { Slide } from "@/content/presentation/types";
import { PLATES } from "@/content/presentation/plates";
import { cx, toRoman } from "@/lib/format";
import Ornament from "@/components/Ornament";
import Plate from "./Plate";

interface SlideViewProps {
  slide: Slide;
  index: number;
  total: number;
}

const NUM = (n: number) => String(n).padStart(2, "0");

/**
 * Rendu d'une diapositive selon son type ET selon sa planche.
 *
 * La composition est décidée par le contenu de la diapositive, dans le
 * registre `PLATES` : pleine page pour les moments forts, bandeau large
 * pour les lieux et les scènes à expliquer, demi-page pour les objets et
 * les bilans. Une diapositive sans planche garde l'ancienne mise en page.
 */
export default function SlideView({ slide }: SlideViewProps) {
  const plate = PLATES[slide.id];

  if (slide.type === "seuil") {
    return <SlideSeuilView slide={slide} plate={plate} />;
  }

  if (slide.type === "chapitre") {
    return <SlideChapitreView slide={slide} plate={plate} />;
  }

  if (slide.type === "contenu") {
    return <SlideContenuView slide={slide} plate={plate} />;
  }

  return null;
}

/* -------------------------------------------------------------------- */
/* Pièces partagées                                                      */
/* -------------------------------------------------------------------- */

/** Surtitre de partie, en petites capitales espacées. */
function Surtitre({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-ui text-[0.68rem] font-medium tracking-[0.32em] text-or-profond uppercase">
      {children}
    </p>
  );
}

/** Filet d'or, double, sous les titres. */
function FiletOr({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cx("space-y-[3px]", className)}>
      <div className="h-px w-56 bg-or" />
      <div className="h-px w-40 bg-or/50" />
    </div>
  );
}

/** Ligne d'ancrage : faits, sources, réserve. Discret, mais toujours présent. */
function AncrageLigne({
  ancrage,
}: {
  ancrage: { nature: "fait" | "analyse"; sources: string[]; reserve?: string };
}) {
  return (
    <footer className="mt-5 border-t border-bordure pt-2.5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span
          className={cx(
            "rounded-sm px-1.5 py-0.5 font-ui text-[0.62rem] font-medium tracking-[0.18em] uppercase",
            ancrage.nature === "fait" ? "bg-emeraude text-ivoire" : "bg-bordeaux text-ivoire"
          )}
        >
          {ancrage.nature === "fait" ? "Fait" : "Analyse"}
        </span>
        {ancrage.sources.length > 0 ? (
          <span className="font-ui text-[0.66rem] tracking-wide text-encre-doux">
            Sources : {ancrage.sources.join(", ")}
          </span>
        ) : null}
        {ancrage.reserve ? (
          <span className="font-ui text-[0.66rem] text-encre-doux italic">{ancrage.reserve}</span>
        ) : null}
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------- */
/* Composition : demi-page — deux masses en vis-à-vis                    */
/* -------------------------------------------------------------------- */
function DemiPage({
  plate,
  numero,
  papier,
  children,
  className,
}: {
  plate: NonNullable<ReturnType<typeof getPlate>>;
  numero?: string;
  papier: "gauche" | "droite";
  children: React.ReactNode;
  className?: string;
}) {
  const imageAGauche = papier === "droite";
  return (
    <article
      className={cx(
        "grid w-full max-w-[118rem] flex-1 items-center gap-8 py-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14",
        className
      )}
    >
      <div className={cx("order-1 flex flex-col justify-center", imageAGauche ? "lg:order-1" : "lg:order-2")}>
        <Plate plate={plate} numero={numero} className="h-[52vh] max-h-[34rem] min-h-64" />
      </div>
      <div className={cx("order-2", imageAGauche ? "lg:order-2" : "lg:order-1")}>{children}</div>
    </article>
  );
}

/* -------------------------------------------------------------------- */
/* Composition : bandeau — la gravure traverse la page                  */
/* -------------------------------------------------------------------- */
function Bandeau({
  plate,
  numero,
  children,
  className,
}: {
  plate: NonNullable<ReturnType<typeof getPlate>>;
  numero?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <article className={cx("flex w-full max-w-[118rem] flex-1 flex-col justify-center py-2", className)}>
      {children}
      <Plate
        plate={plate}
        numero={numero}
        className="mt-5 h-[30vh] max-h-[22rem] min-h-40 w-full shrink-0 [&>figcaption]:mt-1.5"
      />
    </article>
  );
}

const getPlate = (id: string) => PLATES[id];

/* -------------------------------------------------------------------- */
/* Diapositive de contenu courant                                        */
/* -------------------------------------------------------------------- */
function SlideContenuView({
  slide,
  plate,
}: {
  slide: Extract<Slide, { type: "contenu" }>;
  plate: ReturnType<typeof getPlate>;
}) {
  const numero = String(slide.numero).padStart(2, "0");

  const entete = (
    <header className="max-w-[46rem]">
      <Surtitre>{slide.partie}</Surtitre>
      <h2 className="mt-2.5 font-display text-[2.55rem] leading-[1.06] font-bold text-bordeaux lg:text-[3.1rem]">
        {slide.titre}
      </h2>
      <FiletOr className="mt-5" />
      {slide.chapeau ? (
        <p className="mt-4 max-w-[42rem] font-display text-[1.35rem] leading-snug text-bordeaux/85 italic lg:text-[1.5rem]">
          {slide.chapeau}
        </p>
      ) : null}
    </header>
  );

  const points = (
    <ul className="mt-6 grid max-w-[64rem] gap-x-10 gap-y-3 sm:grid-cols-2">
      {slide.points.map((point, i) => (
        <li key={i} className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className={cx(
              "mt-[0.7em] h-2 w-2 shrink-0 rotate-45",
              point.interpretation ? "bg-or-profond/70" : "bg-bordeaux"
            )}
          />
          <span className="font-body text-[1.28rem] leading-snug text-encre lg:text-[1.45rem]">
            {point.texte}
          </span>
        </li>
      ))}
    </ul>
  );

  if (plate && plate.mode === "bandeau") {
    return (
      <Bandeau plate={plate} numero={numero}>
        {entete}
        {points}
        <AncrageLigne ancrage={slide.ancrage} />
      </Bandeau>
    );
  }

  if (plate) {
    return (
      <DemiPage plate={plate} numero={numero} papier={plate.papier}>
        {entete}
        {points}
        <AncrageLigne ancrage={slide.ancrage} />
      </DemiPage>
    );
  }

  /* Repli : mise en page d'origine, sans planche. */
  return (
    <article className="flex w-full max-w-6xl flex-col justify-center py-6">
      {entete}
      {points}
      <AncrageLigne ancrage={slide.ancrage} />
    </article>
  );
}

/* -------------------------------------------------------------------- */
/* Diapositive de chapitre                                               */
/* -------------------------------------------------------------------- */
function SlideChapitreView({
  slide,
  plate,
}: {
  slide: Extract<Slide, { type: "chapitre" }>;
  plate: ReturnType<typeof getPlate>;
}) {
  const entete = (
    <header>
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="font-ui text-[0.7rem] font-medium tracking-[0.34em] text-bordeaux uppercase">
          Chapitre {toRoman(slide.chapitre)}
        </span>
        <span className="font-ui text-[0.64rem] tracking-[0.22em] text-encre-doux uppercase">
          {slide.sousTitre}
        </span>
      </div>
      <h2 className="mt-2 font-display text-[2.6rem] leading-[1.05] font-bold text-encre lg:text-[3.2rem]">
        {slide.titre.replace(/^Chapitre [IVX]+ — /, "")}
      </h2>
      <FiletOr className="mt-4" />
      {slide.chapeau ? (
        <p className="mt-3.5 max-w-[40rem] font-display text-[1.2rem] leading-snug text-bordeaux/85 italic lg:text-[1.35rem]">
          {slide.chapeau}
        </p>
      ) : null}
    </header>
  );

  const corps = (
    <>
      <ol className="mt-5 space-y-[0.55rem]" data-chapitre-evenements>
        {slide.evenements.map((ev, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <span aria-hidden="true" className="mt-[0.15em] min-w-5 font-ui text-[0.72rem] text-or-profond">
              {toRoman(i + 1)}
            </span>
            <span className="font-body text-[1.1rem] leading-snug text-encre lg:text-[1.24rem]">{ev}</span>
          </li>
        ))}
      </ol>

      <div className="mt-5 border-t border-bordure pt-3">
        <p className="font-ui text-[0.6rem] font-medium tracking-[0.3em] text-encre-doux uppercase">
          Personnages
        </p>
        <p className="mt-1 font-body text-[0.95rem] leading-snug text-encre-doux">
          {slide.personnages.join(" · ")}
        </p>
      </div>

      <div className="mt-3 border-l-2 border-or pl-3">
        <p className="font-ui text-[0.6rem] font-medium tracking-[0.3em] text-or-profond uppercase">
          À retenir
        </p>
        <p className="mt-1 font-display text-[1.12rem] leading-snug text-bordeaux italic lg:text-[1.22rem]">
          {slide.portee}
        </p>
      </div>

      <AncrageLigne ancrage={slide.ancrage} />
    </>
  );

  if (plate && plate.mode === "pleine") {
    return (
      <article className="relative flex w-full max-w-[118rem] flex-1 items-stretch">
        {/* la gravure est la page elle-même : posée en fond, elle épouse tout */}
        <div className="absolute inset-0 -z-10">
          <Plate
            plate={plate}
            numero=""
            className="h-full w-full [&>figcaption]:hidden [&>div]:h-full [&>div]:border-0 [&>div>span]:hidden"
          />
        </div>
        <div
          className={cx(
            "flex w-full flex-col justify-center py-4",
            plate.papier === "gauche" ? "max-w-[58%] pr-6" : "ml-auto max-w-[58%] pl-6"
          )}
        >
          {entete}
          {corps}
        </div>
      </article>
    );
  }

  if (plate && plate.mode === "bandeau") {
    return (
      <Bandeau plate={plate} numero={String(slide.chapitre).padStart(2, "0")}>
        <div className="grid gap-x-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <div>
            {entete}
            <div className="mt-4 grid grid-cols-2 gap-x-8">{/* événements en deux colonnes */}</div>
          </div>
          <div className="hidden lg:block">{/* réserve : la bande porte le texte à droite */}</div>
        </div>
        {corps}
      </Bandeau>
    );
  }

  if (plate) {
    return (
      <DemiPage plate={plate} numero={String(slide.chapitre).padStart(2, "0")} papier={plate.papier}>
        {entete}
        {corps}
      </DemiPage>
    );
  }

  /* Repli : mise en page d'origine. */
  return (
    <article className="flex w-full max-w-7xl flex-col justify-center py-4">
      {entete}
      {corps}
    </article>
  );
}

/* -------------------------------------------------------------------- */
/* Diapositive de seuil (ouverture / conclusion)                         */
/* -------------------------------------------------------------------- */
function SlideSeuilView({
  slide,
  plate,
}: {
  slide: Extract<Slide, { type: "seuil" }>;
  plate: ReturnType<typeof getPlate>;
}) {
  const ouverture = slide.variante === "ouverture";

  if (plate) {
    return (
      <article className="relative flex w-full max-w-[118rem] flex-1 items-center">
        <div className="absolute inset-0 -z-10">
          <Plate
            plate={plate}
            numero=""
            prioritaire={ouverture}
            className="h-full w-full [&>figcaption]:hidden [&>div]:h-full [&>div]:border-0 [&>div>span]:hidden"
          />
        </div>

        {/* voile protecteur : le texte est toujours lisible sur la gravure */}
        <div
          aria-hidden="true"
          className={cx(
            "pointer-events-none absolute inset-y-0 w-[62%]",
            plate.papier === "gauche"
              ? "left-0 bg-gradient-to-r from-ivoire/95 via-ivoire/85 to-transparent"
              : "right-0 bg-gradient-to-l from-ivoire/95 via-ivoire/85 to-transparent"
          )}
        />

        <div
          className={cx(
            "relative flex w-full flex-col py-6",
            plate.papier === "gauche" ? "max-w-[52%] pr-6" : "ml-auto max-w-[52%] pl-6"
          )}
        >
          <Ornament className="text-or-profond" />
          <h2 className="mt-6 font-display text-[3.4rem] leading-[1.02] font-bold text-bordeaux lg:text-[4.6rem]">
            {slide.titre}
          </h2>
          <FiletOr className="mt-7" />
          <ul className="mt-7 space-y-1.5">
            {slide.lignes.map((ligne, i) => (
              <li
                key={i}
                className={cx(
                  "font-display text-[1.45rem] text-encre-doux italic lg:text-[1.65rem]",
                  i === slide.lignes.length - 1 &&
                    "mt-3 font-ui text-[0.72rem] tracking-[0.28em] text-or-profond uppercase not-italic"
                )}
              >
                {ligne}
              </li>
            ))}
          </ul>
        </div>
      </article>
    );
  }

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

export { NUM };
