import Link from "next/link";
import { toRoman } from "@/lib/format";

export interface ChapterLink {
  numero: number;
  titre?: string;
}

interface ChapterNavProps {
  precedent?: ChapterLink;
  suivant?: ChapterLink;
}

/** Navigation entre chapitres (précédent / suivant). */
export default function ChapterNav({ precedent, suivant }: ChapterNavProps) {
  return (
    <nav aria-label="Navigation entre chapitres" className="mt-12 border-t border-bordure pt-8">
      <div className="grid gap-4 sm:grid-cols-2">
        {precedent ? (
          <Link
            href={`/chapitres/${precedent.numero}`}
            className="group rounded-lg border border-bordure bg-ivoire p-5 transition-shadow hover:shadow-carte"
          >
            <span className="font-ui text-xs tracking-widest text-encre-doux uppercase">
              Chapitre précédent
            </span>
            <span className="mt-1 block font-display text-xl font-semibold text-bordeaux group-hover:underline">
              Chapitre {toRoman(precedent.numero)}
              {precedent.titre ? <span className="text-encre-doux"> — {precedent.titre}</span> : null}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {suivant ? (
          <Link
            href={`/chapitres/${suivant.numero}`}
            className="group rounded-lg border border-bordure bg-ivoire p-5 text-right transition-shadow hover:shadow-carte"
          >
            <span className="font-ui text-xs tracking-widest text-encre-doux uppercase">
              Chapitre suivant
            </span>
            <span className="mt-1 block font-display text-xl font-semibold text-bordeaux group-hover:underline">
              Chapitre {toRoman(suivant.numero)}
              {suivant.titre ? <span className="text-encre-doux"> — {suivant.titre}</span> : null}
            </span>
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
