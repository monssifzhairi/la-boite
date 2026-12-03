"use client";

import Container from "@/components/Container";
import Button from "@/components/Button";
import Ornament from "@/components/Ornament";

/** Page d’erreur (frontière d’erreur) — en français. */
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section>
      <Container>
        <div className="flex flex-col items-center py-24 text-center">
          <Ornament className="text-or-profond" />
          <h1 className="mt-8 font-display text-4xl font-bold text-bordeaux">
            Une erreur est survenue
          </h1>
          <p className="texte-long mt-4 text-encre-doux">
            Quelque chose n’a pas fonctionné comme prévu. Vous pouvez réessayer ou
            revenir à l’accueil. Si le problème persiste, veuillez nous en informer.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button variant="primaire" size="grand" onClick={reset}>
              Réessayer
            </Button>
            <Button href="/" variant="fantome" size="grand">
              Retour à l’accueil
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
