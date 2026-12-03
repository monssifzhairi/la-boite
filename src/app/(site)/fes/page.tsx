import type { Metadata } from "next";
import SectionEnPreparation from "@/components/SectionEnPreparation";

export const metadata: Metadata = {
  title: "Explorer Fès",
  description:
    "La médina de Fès dans La Boîte à Merveilles : Dar Chouafa, le msid, le bain maure, la Kissaria, le souk des bijoutiers et le contexte culturel du roman.",
};

export default function FesPage() {
  return (
    <SectionEnPreparation
      section="Explorer Fès"
      phase="Phase 3"
      intro="Cette salle proposera un parcours géographique et culturel dans la médina de Fès : les lieux réels du roman, leur histoire et le contexte social du Maroc du début du XXᵉ siècle."
      elements={[
        "Cartographie des lieux du récit : Dar Chouafa, le msid, le bain maure, Sidi Ali Boughaleb.",
        "La Kissaria, le souk des bijoutiers et les marchés de la médina.",
        "Contexte ethnographique : mariage, entremise, croyances populaires, fêtes d'Achoura.",
        "Repères historiques sur Fès et son patrimoine architectural.",
      ]}
    />
  );
}
