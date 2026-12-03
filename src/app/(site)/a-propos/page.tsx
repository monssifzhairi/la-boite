import type { Metadata } from "next";
import Container from "@/components/Container";
import Breadcrumb from "@/components/Breadcrumb";
import Badge from "@/components/Badge";
import Ornament from "@/components/Ornament";
import {
  BILAN_LIENS,
  CHAPTER_TRACE,
  EDITION_REFERENCE,
  INCERTITUDES,
  SOURCES,
} from "@/content/sources";

export const metadata: Metadata = {
  title: "À propos et sources",
  description:
    "Méthode éditoriale, édition de référence, registre des sources littéraires vérifiées et traçabilité des faits publiés sur La Boîte à Merveilles.",
};

const tableWrapper = "overflow-x-auto rounded-lg border border-bordure bg-ivoire shadow-carte";
const tableClass = "w-full min-w-[640px] text-left text-sm";
const thClass =
  "border-b border-bordure bg-ivoire-fonce px-4 py-3 font-ui text-xs font-medium tracking-wider text-bordeaux uppercase";
const tdClass = "border-b border-bordure/60 px-4 py-3 align-top last:border-b-0";

export default function AProposPage() {
  return (
    <section>
      <Container>
        <div className="py-12">
          <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "À propos et sources" }]} />

          <h1 className="mt-6 font-display text-4xl font-bold text-bordeaux sm:text-5xl">
            À propos et sources
          </h1>
          <Ornament className="mt-4 text-or-profond" />
          <p className="texte-long mt-4 text-lg text-encre-doux">
            Ce site est une expérience littéraire numérique consacrée à{" "}
            <em>La Boîte à Merveilles</em> d’Ahmed Sefrioui. Tous les résumés, analyses et
            exercices sont des textes originaux rédigés pour ce projet :{" "}
            <strong>aucun passage du roman n’est reproduit</strong>. Cette page présente
            la méthode éditoriale et le registre des sources qui garantissent l’exactitude
            des faits publiés.
          </p>

          {/* Méthode */}
          <h2 className="mt-14 font-display text-3xl font-bold text-bordeaux">
            Notre méthode éditoriale
          </h2>
          <ul className="texte-long mt-4 list-disc space-y-2 pl-6 text-encre-doux">
            <li>
              <strong className="text-encre">Faits et interprétations sont distingués</strong> :
              chaque contenu est marqué « Fait » (vérifié) ou « Analyse » (interprétation critique).
            </li>
            <li>
              <strong className="text-encre">Aucun titre de chapitre inventé</strong> : le roman
              numérote ses chapitres de I à XII sans titres. Les sous-titres affichés sont
              éditoriaux et clairement marqués comme tels.
            </li>
            <li>
              <strong className="text-encre">Aucune citation sans vérification</strong> : toute
              citation devra être contrôlée sur l’édition imprimée (Seuil) avant publication.
            </li>
            <li>
              <strong className="text-encre">Détails incertains identifiés</strong> : les points
              contestés entre sources sont listés ci-dessous (D1–D8) et vérifiés en Phase 3.
            </li>
          </ul>

          {/* Édition de référence */}
          <h2 className="mt-14 font-display text-3xl font-bold text-bordeaux">
            Édition de référence
          </h2>
          <div className={tableWrapper}>
            <table className={tableClass}>
              <tbody>
                <tr>
                  <th scope="row" className={tdClass + " w-48 font-ui font-medium text-bordeaux"}>
                    Titre
                  </th>
                  <td className={tdClass}>
                    <em>{EDITION_REFERENCE.titre}</em> — {EDITION_REFERENCE.auteur}
                  </td>
                </tr>
                <tr>
                  <th scope="row" className={tdClass + " font-ui font-medium text-bordeaux"}>
                    Éditeur
                  </th>
                  <td className={tdClass}>{EDITION_REFERENCE.editeur}</td>
                </tr>
                <tr>
                  <th scope="row" className={tdClass + " font-ui font-medium text-bordeaux"}>
                    Parution
                  </th>
                  <td className={tdClass}>
                    {EDITION_REFERENCE.annee} ({EDITION_REFERENCE.ecrit})
                  </td>
                </tr>
                <tr>
                  <th scope="row" className={tdClass + " font-ui font-medium text-bordeaux"}>
                    Édition originale
                  </th>
                  <td className={tdClass}>{EDITION_REFERENCE.editionOriginale}</td>
                </tr>
                <tr>
                  <th scope="row" className={tdClass + " font-ui font-medium text-bordeaux"}>
                    Réédition (ISBN)
                  </th>
                  <td className={tdClass}>{EDITION_REFERENCE.isbnReedition}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Registre des sources */}
          <h2 className="mt-14 font-display text-3xl font-bold text-bordeaux">
            Registre des sources
          </h2>
          <p className="texte-long mt-4 text-encre-doux">
            {BILAN_LIENS.total} références, toutes ouvertes et vérifiées le{" "}
            {BILAN_LIENS.verifiesLe} : {BILAN_LIENS.libres} sont consultables librement et{" "}
            {BILAN_LIENS.restreints} demandent un compte ou une vérification anti-robot,
            signalé dans la colonne « Accès ». Le libellé « Session Google » indique un
            contenu hébergé sur Google Sites, qui demande parfois une session Google.
          </p>
          <div className={tableWrapper}>
            <table className={tableClass}>
              <thead>
                <tr>
                  <th scope="col" className={thClass}>
                    Code
                  </th>
                  <th scope="col" className={thClass}>
                    Source
                  </th>
                  <th scope="col" className={thClass}>
                    Type
                  </th>
                  <th scope="col" className={thClass}>
                    Usage
                  </th>
                  <th scope="col" className={thClass}>
                    Accès
                  </th>
                </tr>
              </thead>
              <tbody>
                {SOURCES.map((source) => (
                  <tr key={source.code}>
                    <td className={tdClass}>
                      <Badge variant="saison">{source.code}</Badge>
                    </td>
                    <td className={tdClass}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-bordeaux underline decoration-or decoration-2 underline-offset-2 hover:text-bordeaux-fonce"
                      >
                        {source.titre}
                      </a>
                    </td>
                    <td className={tdClass}>{source.type}</td>
                    <td className={tdClass}>{source.note}</td>
                    <td className={tdClass}>
                      <span className="whitespace-nowrap font-ui text-xs text-encre-doux">
                        {source.acces}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Traçabilité par chapitre */}
          <h2 className="mt-14 font-display text-3xl font-bold text-bordeaux">
            Traçabilité par chapitre
          </h2>
          <p className="texte-long mt-4 text-encre-doux">
            Les événements de chaque chapitre sont attestés par au moins deux sources
            indépendantes concordantes.
          </p>
          <div className={tableWrapper}>
            <table className={tableClass}>
              <thead>
                <tr>
                  <th scope="col" className={thClass}>
                    Chapitre
                  </th>
                  <th scope="col" className={thClass}>
                    Événements attestés
                  </th>
                  <th scope="col" className={thClass}>
                    Sources
                  </th>
                  <th scope="col" className={thClass}>
                    Confiance
                  </th>
                </tr>
              </thead>
              <tbody>
                {CHAPTER_TRACE.map((row) => (
                  <tr key={row.chapitre}>
                    <td className={tdClass + " font-display text-lg font-bold text-bordeaux"}>
                      {row.chapitre}
                    </td>
                    <td className={tdClass}>{row.evenements}</td>
                    <td className={tdClass}>{row.sources.join(", ")}</td>
                    <td className={tdClass}>
                      <Badge variant="fait">{row.confiance}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Détails incertains */}
          <h2 className="mt-14 font-display text-3xl font-bold text-bordeaux">
            Détails incertains ou contestés
          </h2>
          <p className="texte-long mt-4 text-encre-doux">
            Huit points divergent entre les sources secondaires. Ils seront vérifiés
            contre l’édition Seuil avant la publication des contenus correspondants.
          </p>
          <div className={tableWrapper}>
            <table className={tableClass}>
              <thead>
                <tr>
                  <th scope="col" className={thClass}>
                    Réf.
                  </th>
                  <th scope="col" className={thClass}>
                    Détail
                  </th>
                  <th scope="col" className={thClass}>
                    Divergence
                  </th>
                  <th scope="col" className={thClass}>
                    Traitement
                  </th>
                </tr>
              </thead>
              <tbody>
                {INCERTITUDES.map((item) => (
                  <tr key={item.id}>
                    <td className={tdClass}>
                      <Badge variant="analyse">{item.id}</Badge>
                    </td>
                    <td className={tdClass + " font-medium"}>{item.detail}</td>
                    <td className={tdClass}>{item.divergence}</td>
                    <td className={tdClass}>{item.traitement}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Crédits */}
          <h2 className="mt-14 font-display text-3xl font-bold text-bordeaux">Crédits</h2>
          <ul className="texte-long mt-4 list-disc space-y-2 pl-6 text-encre-doux">
            <li>
              Typographies : Cormorant Garamond, Source Serif 4, Jost et Amiri — licences
              SIL Open Font License, fichiers auto-hébergés.
            </li>
            <li>
              Motifs et ornements : illustrations SVG originales dessinées pour ce projet.
            </li>
            <li>
              Contenus : textes originaux rédigés pour le site, d’après le roman d’Ahmed
              Sefrioui (Seuil, 1954) et les sources listées ci-dessus.
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
