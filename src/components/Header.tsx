"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION } from "@/content/navigation";
import { BrandMark } from "./Ornament";
import Container from "./Container";
import ProgressBar from "./ProgressBar";
import { cx } from "@/lib/format";

/** En-tête persistant : marque, navigation principale, progression. */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-or/60 bg-ivoire/95 backdrop-blur">
      <Container>
        <div className="flex items-center justify-between gap-4 py-3">
          <Link href="/" className="flex items-center gap-3" aria-label="La Boîte à Merveilles — Accueil">
            <BrandMark className="h-10 w-10 shrink-0 text-bordeaux" />
            <span className="leading-tight">
              <span className="block font-display text-xl font-bold text-bordeaux sm:text-2xl">
                La Boîte à Merveilles
              </span>
              <span className="block font-ui text-[11px] tracking-[0.2em] text-encre-doux uppercase">
                Ahmed Sefrioui · 1954
              </span>
            </span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
              {NAVIGATION.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cx(
                        "font-ui text-sm tracking-wide transition-colors",
                        isActive
                          ? "font-medium text-bordeaux underline decoration-or decoration-2 underline-offset-4"
                          : "text-encre-doux hover:text-bordeaux"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden w-40 md:block">
            <ProgressBar value={0} label="Progression" />
          </div>

          <button
            type="button"
            className="rounded border border-bordeaux/40 px-3 py-2 font-ui text-sm text-bordeaux lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Fermer" : "Menu"}
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <nav aria-label="Navigation mobile" id="menu-mobile" className="border-t border-bordure bg-ivoire lg:hidden">
          <Container>
            <ul className="space-y-1 py-4">
              {NAVIGATION.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={cx(
                        "block rounded px-3 py-2 font-ui text-base",
                        isActive
                          ? "bg-bordeaux/5 font-medium text-bordeaux"
                          : "text-encre-doux hover:bg-bordeaux/5 hover:text-bordeaux"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-bordure py-4">
              <ProgressBar value={0} label="Progression" />
            </div>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
