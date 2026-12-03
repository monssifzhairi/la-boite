import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "Présentation — La Boîte à Merveilles",
    template: "%s · La Boîte à Merveilles",
  },
  description:
    "Mode présentation pour la classe : 25 diapositives, navigation clavier, notes du présentateur et quiz interactif.",
  // Le deck est destiné à la projection : il ne doit pas être indexé.
  robots: { index: false, follow: false },
};

/**
 * Gabarit du mode présentation : aucun en-tête, aucun pied de page.
 * Tout l'écran appartient à la diapositive.
 */
export default function PresentationLayout({ children }: { children: ReactNode }) {
  return <div className="presentation-root flex min-h-screen flex-col">{children}</div>;
}
