import { cx } from "@/lib/format";

interface ProgressBarProps {
  /** Valeur entre 0 et 100. */
  value: number;
  label?: string;
  className?: string;
}

/** Barre de progression (lecture, quiz, parcours). */
export default function ProgressBar({ value, label = "Progression", className }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)));
  return (
    <div className={cx("w-full", className)}>
      <div className="mb-1 flex items-center justify-between font-ui text-xs tracking-wide text-encre-doux uppercase">
        <span>{label}</span>
        <span aria-hidden="true">{clamped} %</span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
        className="h-2 overflow-hidden rounded-full bg-bordure/60"
      >
        <div
          className="h-full rounded-full bg-or transition-[width] duration-500"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
