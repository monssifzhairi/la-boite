import type { Metadata } from "next";
import SectionEnPreparation from "@/components/SectionEnPreparation";

export const metadata: Metadata = {
  title: "Analyse Littéraire",
  description:
    "Thèmes, symboles, narrateur, temps, espace et style de La Boîte à Merveilles d'Ahmed Sefrioui.",
};

export default function AnalysePage() {
  return (
    <SectionEnPreparation
      section="Analyse Littéraire"
      phase="Phase 3"
      intro="Cette salle approfondira les grandes entrées de l'analyse littéraire : les thèmes, les symboles, le statut du narrateur, le traitement du temps et de l'espace, et les procédés d'écriture."
      elements={[
        "Thèmes majeurs : solitude, imaginaire, famille, foi populaire, passage à l'âge adulte.",
        "Symboles : la boîte, la lampe à pétrole, les bracelets, les espaces clos et ouverts.",
        "Le narrateur : focalisation enfantine, récit rétrospectif, distance de l'adulte.",
        "Temps et espace : durée du récit, saisons, espaces réels et espaces rêvés.",
        "Style et langue : oralité, arabismes, procédés descriptifs.",
      ]}
    />
  );
}
