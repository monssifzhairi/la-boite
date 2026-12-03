import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { arabicFont, bodyFont, displayFont, uiFont } from "./fonts";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  // URL de base provisoire (domaine personnalisé à trancher ultérieurement).
  metadataBase: new URL("https://la-boite-a-merveilles.vercel.app"),
  title: {
    default: "La Boîte à Merveilles — Ahmed Sefrioui",
    template: "%s · La Boîte à Merveilles",
  },
  description:
    "Expérience littéraire immersive autour de La Boîte à Merveilles d'Ahmed Sefrioui : les 12 chapitres, les personnages, Fès, l'analyse littéraire et L'Académie.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "La Boîte à Merveilles",
    title: "La Boîte à Merveilles — Ahmed Sefrioui",
    description:
      "Un musée littéraire numérique : chapitres, personnages, Fès, analyse et exercices pour (re)découvrir le roman d'Ahmed Sefrioui.",
  },
  robots: {
    index: true,
    follow: true,
  },
  // Les aperçus de liens affichent toujours le titre et la description.
  twitter: {
    card: "summary",
  },
};

export const viewport: Viewport = {
  themeColor: "#5e1224",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${displayFont.variable} ${bodyFont.variable} ${uiFont.variable} ${arabicFont.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
