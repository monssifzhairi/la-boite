import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/format";

interface CardProps {
  titre: string;
  href?: string;
  extrait?: string;
  meta?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/** Carte éditoriale (chapitre, personnage, lieu, dossier). */
export default function Card({ titre, href, extrait, meta, children, className }: CardProps) {
  const content = (
    <>
      {meta ? <div className="mb-3 flex flex-wrap gap-2">{meta}</div> : null}
      <h3 className="font-display text-2xl font-semibold text-bordeaux">{titre}</h3>
      {extrait ? <p className="mt-2 text-encre-doux">{extrait}</p> : null}
      {children}
    </>
  );

  const classes = cx(
    "block rounded-lg border border-bordure bg-ivoire p-6 shadow-carte transition-shadow duration-300",
    href && "hover:shadow-carte-survol",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return <article className={classes}>{content}</article>;
}
