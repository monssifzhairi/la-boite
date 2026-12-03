import type { Metadata } from "next";
import PresenterWindow from "@/components/presentation/PresenterWindow";

export const metadata: Metadata = {
  title: "Fenêtre du présentateur",
  description: "Notes, transitions et commandes de la présentation (écran privé).",
  robots: { index: false, follow: false },
};

export default function PresentateurPage() {
  return <PresenterWindow />;
}
