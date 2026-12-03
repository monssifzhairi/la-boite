import type { ReactNode } from "react";
import { cx } from "@/lib/format";

export type BadgeVariant =
  | "fait"
  | "analyse"
  | "facile"
  | "intermediaire"
  | "avance"
  | "saison";

const VARIANTS: Record<BadgeVariant, string> = {
  fait: "bg-emeraude text-ivoire border-emeraude",
  analyse: "bg-bordeaux text-ivoire border-bordeaux",
  facile: "bg-emeraude-clair text-ivoire border-emeraude-clair",
  intermediaire: "bg-or text-encre border-or",
  avance: "bg-bordeaux-fonce text-ivoire border-bordeaux-fonce",
  saison: "bg-transparent text-cedre border-cedre/40",
};

interface BadgeProps {
  variant: BadgeVariant;
  children: ReactNode;
  className?: string;
}

/**
 * Badge éditorial : distingue les faits vérifiés (« Fait ») des
 * interprétations (« Analyse ») et les niveaux de quiz.
 */
export default function Badge({ variant, children, className }: BadgeProps) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-ui text-xs font-medium tracking-wide uppercase",
        VARIANTS[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
