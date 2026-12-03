"use client";

import "./globals.css";

/** Erreur globale (racine) — autonome, en français. */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="fr">
      <body className="flex min-h-screen flex-col items-center justify-center bg-ivoire px-6 text-center">
        <p className="font-display text-5xl font-bold text-bordeaux">La Boîte à Merveilles</p>
        <h1 className="mt-6 font-display text-3xl font-semibold text-bordeaux">
          Une erreur est survenue
        </h1>
        <p className="mt-4 max-w-prose text-encre-doux">
          Le site a rencontré un problème inattendu. Veuillez réessayer dans un instant.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 rounded bg-bordeaux px-6 py-3 font-ui font-medium text-ivoire hover:bg-bordeaux-fonce"
        >
          Réessayer
        </button>
      </body>
    </html>
  );
}
