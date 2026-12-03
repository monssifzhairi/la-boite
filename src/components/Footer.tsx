import Link from "next/link";
import { NAVIGATION } from "@/content/navigation";
import Ornament, { BrandMark } from "./Ornament";
import Container from "./Container";

/** Pied de page : navigation, crédits et mentions. */
export default function Footer() {
  return (
    <footer className="mt-16 bg-cedre text-ivoire">
      <Container>
        <div className="py-12">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <BrandMark className="h-12 w-12 text-or" />
              <div>
                <p className="font-display text-2xl font-bold">La Boîte à Merveilles</p>
                <p className="font-ui text-xs tracking-[0.2em] text-ivoire/70 uppercase">
                  Ahmed Sefrioui · 1954
                </p>
              </div>
            </div>
            <Ornament className="text-or/70" />
          </div>

          <nav aria-label="Navigation de pied de page" className="mt-10">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
              {NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-ui text-sm text-ivoire/85 transition-colors hover:text-or"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 border-t border-ivoire/15 pt-6 text-sm text-ivoire/70">
            <p>
              Expérience littéraire numérique d’après le roman{" "}
              <em>La Boîte à Merveilles</em> d’Ahmed Sefrioui (Éditions du Seuil, 1954).
              Tous les résumés et analyses sont des textes originaux : aucun passage du roman
              n’est reproduit.
            </p>
            <p className="mt-2">
              Polices : Cormorant Garamond, Source Serif 4, Jost et Amiri (licence SIL Open
              Font License). Sources littéraires :{" "}
              <Link href="/a-propos" className="text-or underline underline-offset-2 hover:text-or-doux">
                page À propos et sources
              </Link>
              .
            </p>
            <p className="mt-4 font-ui text-xs tracking-wide uppercase">
              © 2026 La Boîte à Merveilles — Tous droits réservés
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
