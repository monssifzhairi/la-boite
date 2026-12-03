import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/**
 * Gabarit du site d'exploration : en-tête et pied de page communs.
 * Les URL restent identiques (les groupes de routes sont transparents).
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#contenu" className="skip-link">
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
