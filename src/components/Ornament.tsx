import { cx } from "@/lib/format";

interface OrnamentProps {
  className?: string;
}

/**
 * Ornement zellige : étoile à huit branches (deux carrés superposés)
 * entre deux filets. Dessiné en SVG, sans image externe.
 */
export default function Ornament({ className }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 240 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      focusable="false"
      className={cx("h-6 w-60", className)}
    >
      <line x1="0" y1="12" x2="92" y2="12" />
      <line x1="148" y1="12" x2="240" y2="12" />
      <rect x="112" y="4" width="16" height="16" />
      <rect x="112" y="4" width="16" height="16" transform="rotate(45 120 12)" />
      <circle cx="100" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="140" cy="12" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Marque du site : étoile à huit branches dans un carré. */
export function BrandMark({ className }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      focusable="false"
      className={cx("h-10 w-10", className)}
    >
      <rect x="6" y="6" width="36" height="36" />
      <rect x="14" y="14" width="20" height="20" />
      <rect x="14" y="14" width="20" height="20" transform="rotate(45 24 24)" />
      <circle cx="24" cy="24" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
