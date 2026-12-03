import Container from "@/components/Container";
import Button from "@/components/Button";
import Ornament from "@/components/Ornament";

/**
 * Page d’accueil — fondation de la Phase 1.
 * L’expérience immersive complète (boîte interactive, salles du musée)
 * sera livrée en Phase 2.
 */
export default function HomePage() {
  return (
    <>
      <section className="grain-papier bg-bordeaux text-ivoire">
        <Container>
          <div className="flex flex-col items-center py-20 text-center sm:py-28">
            <Ornament className="text-or" />
            <p className="mt-8 font-ui text-sm tracking-[0.3em] text-or-doux uppercase">
              Le roman d’Ahmed Sefrioui · 1954
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-5xl leading-tight font-bold sm:text-6xl lg:text-7xl">
              La Boîte à Merveilles
            </h1>
            <p className="texte-long mt-6 text-lg text-ivoire/85">
              Un musée littéraire numérique pour (re)découvrir le roman d’Ahmed Sefrioui :
              les douze chapitres, les personnages de Dar Chouafa, la médina de Fès,
              l’analyse littéraire et L’Académie.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button href="/a-propos" variant="or" size="grand">
                Consulter les sources
              </Button>
              <Button href="/chapitres" variant="fantome" size="grand" className="border-ivoire/70 text-ivoire hover:bg-ivoire/10">
                Les 12 chapitres
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <div className="py-16">
            <h2 className="font-display text-3xl font-bold text-bordeaux sm:text-4xl">
              Le parcours du visiteur
            </h2>
            <Ornament className="mt-4 text-or-profond" />
            <p className="texte-long mt-4 text-encre-doux">
              L’expérience se déploie en sept salles. Chacune est pensée comme une étape
              de visite : découvrir, lire, explorer, analyser, apprendre.
            </p>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Accueil", "La boîte interactive et la découverte du roman."],
                ["Le Roman", "L’auteur, le contexte de publication et l’œuvre."],
                ["Les 12 Chapitres", "Résumés, chronologies, analyses et vocabulaire."],
                ["Les Personnages", "Portraits, relations et évolution des habitants de Dar Chouafa."],
                ["Explorer Fès", "Les lieux du roman et leur contexte culturel."],
                ["Analyse Littéraire", "Thèmes, symboles, narrateur, temps, espace et style."],
                ["L’Académie", "Questions de compréhension, quiz et fiches de révision."],
              ].map(([titre, texte], index) => (
                <li
                  key={titre}
                  className="rounded-lg border border-bordure bg-ivoire p-5 shadow-carte"
                >
                  <span className="font-display text-3xl font-bold text-or-profond">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-bordeaux">
                    {titre}
                  </h3>
                  <p className="mt-1 text-encre-doux">{texte}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>
    </>
  );
}
