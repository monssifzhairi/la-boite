import type { Metadata } from "next";
import SectionEnPreparation from "@/components/SectionEnPreparation";

export const metadata: Metadata = {
  title: "Le Roman",
  description:
    "Ahmed Sefrioui, le contexte de publication et la présentation générale de La Boîte à Merveilles.",
};

export default function RomanPage() {
  return (
    <SectionEnPreparation
      section="Le Roman"
      phase="Phase 3"
      intro="Cette salle présentera l'auteur Ahmed Sefrioui, le contexte historique et littéraire du Maroc des années 1950, la genèse du roman et sa place dans la littérature marocaine d'expression française."
      elements={[
        "Portrait biographique documenté d'Ahmed Sefrioui (1915–2004) et sa bibliographie.",
        "Contexte de publication : le Maroc protectoral, la revue Souffles et l'émergence d'une littérature nationale.",
        "Fiche d'identité de l'œuvre : genre, narration, structure, temporalité, cadre spatial.",
        "Réception critique et débat sur la dimension ethnographique du roman.",
      ]}
    />
  );
}
