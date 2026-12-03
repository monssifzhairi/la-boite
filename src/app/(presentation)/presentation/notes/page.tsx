import type { Metadata } from "next";
import { DECK } from "@/content/presentation/storyline";
import { QUESTIONS_QUIZ } from "@/content/presentation/quiz-classe";
import Ornament from "@/components/Ornament";
import { toRoman } from "@/lib/format";

export const metadata: Metadata = {
  title: "Notes du présentateur",
  description: "Notes, transitions et minutage des 25 diapositives de la présentation.",
  robots: { index: false, follow: false },
};

/**
 * Version imprimable des notes du présentateur.
 * Accessible depuis la fenêtre présentateur et imprimable en A4.
 */
export default function NotesPage() {
  return (
    <main className="mx-auto max-w-4xl bg-ivoire px-6 py-10 print:px-0">
      <header className="border-b-2 border-bordeaux pb-6">
        <Ornament className="text-or-profond" />
        <h1 className="mt-4 font-display text-4xl font-bold text-bordeaux">
          Notes du présentateur
        </h1>
        <p className="mt-2 font-body text-encre-doux">
          {DECK.titre} — {DECK.sousTitre}. 25 diapositives, 12 à 15 minutes.
        </p>
        <p className="mt-2 font-ui text-sm text-encre-doux">
          Document imprimable — une page couvre plusieurs diapositives.
        </p>
      </header>

      <section className="mt-8">
        <h2 className="font-ui text-xs tracking-[0.3em] text-or-profond uppercase">Minutage cible</h2>
        <table className="mt-3 w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-bordure">
              <th scope="col" className="py-2 font-ui text-xs tracking-wider text-bordeaux uppercase">
                Partie
              </th>
              <th scope="col" className="py-2 font-ui text-xs tracking-wider text-bordeaux uppercase">
                Durée
              </th>
              <th scope="col" className="py-2 font-ui text-xs tracking-wider text-bordeaux uppercase">
                Diapositives
              </th>
            </tr>
          </thead>
          <tbody>
            {DECK.parties.map((partie) => {
              const items = DECK.slides.filter((s) => s.partie === partie.titre);
              const debut = DECK.slides.indexOf(items[0]) + 1;
              const fin = DECK.slides.indexOf(items[items.length - 1]) + 1;
              return (
                <tr key={partie.numero} className="border-b border-bordure/60">
                  <td className="py-2 font-body text-encre">
                    {partie.numero}. {partie.titre}
                  </td>
                  <td className="py-2 font-body text-encre-doux">{partie.dureeCible}</td>
                  <td className="py-2 font-body text-encre-doux">
                    {debut === fin ? `n° ${debut}` : `n° ${debut}–${fin}`}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <section className="mt-10">
        {DECK.slides.map((slide, i) => (
          <article
            key={slide.id}
            className="mb-8 break-inside-avoid rounded border border-bordure bg-white/60 p-5"
          >
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-display text-2xl font-bold text-or-profond">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="font-display text-xl font-semibold text-bordeaux">{slide.titre}</h2>
              <span className="font-ui text-xs tracking-wider text-encre-doux uppercase">
                {slide.partie}
                {slide.type === "chapitre" ? ` · ch. ${toRoman(slide.chapitre)}` : ""}
                {slide.note.duree ? ` · ${slide.note.duree}` : ""}
              </span>
            </div>

            <dl className="mt-3 space-y-2">
              <div>
                <dt className="font-ui text-[0.7rem] tracking-[0.2em] text-encre-doux uppercase">
                  Ce que voit la classe
                </dt>
                <dd className="font-body text-sm text-encre">{slide.note.audience}</dd>
              </div>
              <div>
                <dt className="font-ui text-[0.7rem] tracking-[0.2em] text-encre-doux uppercase">
                  À dire en plus
                </dt>
                <dd className="font-body text-sm text-encre">{slide.note.developpement}</dd>
              </div>
              <div>
                <dt className="font-ui text-[0.7rem] tracking-[0.2em] text-encre-doux uppercase">
                  Transition
                </dt>
                <dd className="font-body text-sm text-encre italic">{slide.note.transition}</dd>
              </div>
              {slide.note.vigilance ? (
                <div>
                  <dt className="font-ui text-[0.7rem] tracking-[0.2em] text-bordeaux uppercase">
                    Vigilance
                  </dt>
                  <dd className="font-body text-sm text-bordeaux">{slide.note.vigilance}</dd>
                </div>
              ) : null}
              {"ancrage" in slide ? (
                <div>
                  <dt className="font-ui text-[0.7rem] tracking-[0.2em] text-encre-doux uppercase">
                    Ancrage ({slide.ancrage.nature === "fait" ? "Fait" : "Analyse"})
                  </dt>
                  <dd className="font-body text-sm text-encre-doux">
                    {slide.ancrage.sources.length > 0
                      ? slide.ancrage.sources.join(", ")
                      : "Aucune source — interprétation"}
                    {slide.ancrage.reserve ? ` — ${slide.ancrage.reserve}` : ""}
                  </dd>
                </div>
              ) : null}
            </dl>
          </article>
        ))}
      </section>

      <section className="mt-10 border-t-2 border-bordeaux pt-6">
        <h2 className="font-display text-2xl font-bold text-bordeaux">Quiz — corrigés</h2>
        <ol className="mt-3 space-y-3">
          {QUESTIONS_QUIZ.map((q, i) => (
            <li key={q.id} className="font-body text-sm text-encre">
              <span className="font-ui text-xs text-or-profond">{String(i + 1).padStart(2, "0")}.</span>{" "}
              <strong>{q.question}</strong> — {q.propositions[q.bonneReponse]}
              <span className="block text-encre-doux">{q.corrige}</span>
              <span className="block font-ui text-xs text-encre-doux">
                Sources : {String(q.sources.join(", "))}
                {q.reserve ? ` — ${q.reserve}` : ""}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
