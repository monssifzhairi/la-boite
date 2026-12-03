import Image from "next/image";
import type { PlateSpec } from "@/content/presentation/plates";
import { cx } from "@/lib/format";

interface PlateProps {
  plate: PlateSpec;
  /** Classe de cadre fournie par la composition (rapport d'aspect, largeur). */
  className?: string;
  /** Passe l'image en priorité haute (diapositive d'ouverture). */
  prioritaire?: boolean;
  /** Numéro de planche affiché dans la légende (« Planche VIII »). */
  numero?: string;
}

/**
 * Une planche gravée, présentée comme dans un livre : papier accordé à la
 * page, filet fin, légende en italique. L'image est toujours un JPEG servi
 * par `public/plates`, dimensionné en `sizes` pour ne télécharger que le
 * nécessaire à la projection.
 */
export default function Plate({ plate, className, prioritaire = false, numero }: PlateProps) {
  return (
    <figure className={cx("flex flex-col", className)}>
      <div className="plate-frame">
        <Image
          src={`/plates/${plate.fichier}.jpg`}
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          priority={prioritaire}
          className="object-cover"
          style={{ objectPosition: plate.cadrage ?? "center" }}
        />
        {/* filets de la planche : le double trait de l'imprimerie */}
        <span
          aria-hidden="true"
          className="plate-filet pointer-events-none absolute inset-0 border border-encre/55"
        />
        <span
          aria-hidden="true"
          className="plate-filet pointer-events-none absolute inset-[6px] border border-encre/30"
        />
      </div>
      <figcaption className="mt-2 font-display text-[0.78rem] leading-snug text-encre-doux italic">
        {numero ? <span className="not-italic">Planche {numero} — </span> : null}
        {plate.legende}
      </figcaption>
    </figure>
  );
}
