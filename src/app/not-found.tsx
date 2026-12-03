import Container from "@/components/Container";
import Button from "@/components/Button";
import Ornament from "@/components/Ornament";

/** Page 404 — en français, dans l’identité visuelle du site. */
export default function NotFoundPage() {
  return (
    <section>
      <Container>
        <div className="flex flex-col items-center py-24 text-center">
          <Ornament className="text-or-profond" />
          <p className="mt-8 font-display text-8xl font-bold text-bordeaux">404</p>
          <h1 className="mt-4 font-display text-3xl font-semibold text-bordeaux sm:text-4xl">
            Page introuvable
          </h1>
          <p className="texte-long mt-4 text-encre-doux">
            Cette page n’existe pas ou a été déplacée. Comme la boîte de Sidi Mohammed,
            elle contient peut-être des merveilles… mais pas ici. Revenez à l’accueil
            ou consultez les sources du projet.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="/" variant="primaire" size="grand">
              Retour à l’accueil
            </Button>
            <Button href="/a-propos" variant="fantome" size="grand">
              À propos et sources
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
