import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/format";

type Variant = "primaire" | "or" | "fantome";
type Size = "petit" | "moyen" | "grand";

interface ButtonProps {
  href?: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaLabel?: string;
}

const VARIANTS: Record<Variant, string> = {
  primaire: "bg-bordeaux text-ivoire hover:bg-bordeaux-fonce border border-bordeaux",
  or: "bg-or text-encre hover:bg-or-doux border border-or",
  fantome: "bg-transparent text-bordeaux hover:bg-bordeaux/5 border border-bordeaux/40",
};

const SIZES: Record<Size, string> = {
  petit: "px-3 py-1.5 text-sm",
  moyen: "px-5 py-2.5 text-base",
  grand: "px-7 py-3.5 text-lg",
};

/** Bouton du design system (lien ou action). */
export default function Button({
  href,
  variant = "primaire",
  size = "moyen",
  children,
  className,
  onClick,
  type = "button",
  ariaLabel,
}: ButtonProps) {
  const classes = cx(
    "inline-flex items-center justify-center gap-2 rounded font-ui font-medium tracking-wide transition-colors duration-200",
    VARIANTS[variant],
    SIZES[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
