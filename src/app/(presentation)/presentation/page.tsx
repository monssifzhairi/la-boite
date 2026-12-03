import type { Metadata } from "next";
import Deck from "@/components/presentation/Deck";

export const metadata: Metadata = {
  title: "Mode présentation",
  description:
    "25 diapositives pour présenter La Boîte à Merveilles en classe : navigation clavier, notes du présentateur et quiz interactif.",
};

export default function PresentationPage() {
  return <Deck initialGarde />;
}
