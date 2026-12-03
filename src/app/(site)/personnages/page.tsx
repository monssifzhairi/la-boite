import type { Metadata } from "next";
import SectionEnPreparation from "@/components/SectionEnPreparation";

export const metadata: Metadata = {
  title: "Les Personnages",
  description:
    "Portraits, relations et évolution des personnages de La Boîte à Merveilles : Sidi Mohammed, Lalla Zoubida, Maâlem Abdeslam et les habitants de Dar Chouafa.",
};

export default function PersonnagesPage() {
  return (
    <SectionEnPreparation
      section="Les Personnages"
      phase="Phase 3"
      intro="Cette salle dressera le portrait des habitants de Dar Chouafa et de leur entourage, leurs liens de voisinage, d'amitié et de famille, ainsi que leur évolution au fil du récit."
      elements={[
        "Portraits détaillés : Sidi Mohammed, Lalla Zoubida, Maâlem Abdeslam, Lalla Aïcha, Zineb, Rahma, Driss El Aouad.",
        "Personnages secondaires : Lalla Kenza, le Fqih, Abdellah, Sidi El Arafi, Salama, Moulay Larbi.",
        "Cartographie des relations et des tensions entre voisins et familles.",
        "Évolution des personnages au fil des douze chapitres.",
      ]}
    />
  );
}
