import type { ReactNode } from "react";
import { cx } from "@/lib/format";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/** Conteneur de mise en page (largeur maximale + gouttières responsives). */
export default function Container({ children, className }: ContainerProps) {
  return (
    <div className={cx("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}
