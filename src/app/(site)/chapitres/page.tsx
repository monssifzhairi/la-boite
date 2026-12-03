import type { Metadata } from "next";
import SectionEnPreparation from "@/components/SectionEnPreparation";

export const metadata: Metadata = {
  title: "Les 12 Chapitres",
  description:
    "Résumé détaillé, chronologie, personnages présents, événements essentiels, analyse, vocabulaire et quiz pour chacun des douze chapitres.",
};

export default function ChapitresPage() {
  return (
    <SectionEnPreparation
      section="Les 12 Chapitres"
      phase="Phase 3"
      intro="Chaque chapitre disposera de sa propre salle : un résumé original, le déroulement chronologique, les personnages présents, les événements essentiels, une analyse, le vocabulaire et des exercices."
      elements={[
        "Une page dédiée par chapitre (I à XII), avec numérotation romaine et sous-titre éditorial signalé.",
        "Résumé détaillé et déroulement chronologique, appuyés sur des sources vérifiées.",
        "Personnages présents, événements essentiels et vocabulaire à retenir.",
        "Analyse et interprétation distinctes des faits, avec badges « Fait » et « Analyse ».",
        "Questions de compréhension et quiz interactif à trois niveaux.",
      ]}
    />
  );
}
