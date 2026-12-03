import type { Metadata } from "next";
import SectionEnPreparation from "@/components/SectionEnPreparation";

export const metadata: Metadata = {
  title: "L'Académie",
  description:
    "Questions de compréhension, quiz interactifs à trois niveaux et fiches de révision pour maîtriser La Boîte à Merveilles.",
};

export default function AcademiePage() {
  return (
    <SectionEnPreparation
      section="L'Académie"
      phase="Phase 4"
      intro="L'Académie réunira les outils d'apprentissage : questions de compréhension, quiz interactifs, fiches de révision et suivi de progression personnalisé."
      elements={[
        "Banque de questions de compréhension classées par chapitre.",
        "Quiz interactifs à trois niveaux : Facile, Intermédiaire, Avancé.",
        "Fiches de révision et aide-mémoire pour l'examen régional.",
        "Progression enregistrée localement sur l'appareil (localStorage), sans compte.",
      ]}
    />
  );
}
