import type { ReactNode } from "react";
import Breadcrumb from "./Breadcrumb";
import Badge from "./Badge";
import Button from "./Button";
import Container from "./Container";
import Ornament from "./Ornament";

interface SectionEnPreparationProps {
  /** Libellé de la section (fil d’Ariane et titre). */
  section: string;
  /** Phrase d’introduction décrivant la future salle. */
  intro: string;
  /** Phase de livraison prévue. */
  phase: string;
  /** Éléments prévus dans cette salle. */
  elements: string[];
  children?: ReactNode;
}

/**
 * Gabarit de page de section encore vide (Phase 1).
 * Annonce honnêtement le contenu à venir, sans contenu factice.
 */
export default function SectionEnPreparation({
  section,
  intro,
  phase,
  elements,
  children,
}: SectionEnPreparationProps) {
  return (
    <section>
      <Container>
        <div className="py-12">
          <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: section }]} />

          <div className="mt-8 max-w-3xl">
            <Badge variant="analyse">Contenu en préparation · {phase}</Badge>
            <h1 className="mt-4 font-display text-4xl font-bold text-bordeaux sm:text-5xl">
              {section}
            </h1>
            <Ornament className="mt-4 text-or-profond" />
            <p className="mt-4 text-lg text-encre-doux">{intro}</p>
          </div>

          {children}

          <div className="mt-10 max-w-3xl rounded-lg border border-bordure bg-ivoire-fonce p-6">
            <h2 className="font-display text-2xl font-semibold text-bordeaux">
              Ce que contiendra cette salle
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-encre-doux">
              {elements.map((element) => (
                <li key={element}>{element}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-encre-doux">
              Cette page est un squelette de la Phase 1 : elle sera remplie lors d’une phase
              ultérieure, une fois les contenus rédigés et vérifiés.
            </p>
          </div>

          <div className="mt-8">
            <Button href="/" variant="fantome" size="moyen">
              Retour à l’accueil
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
