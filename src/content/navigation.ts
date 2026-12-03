export interface NavigationItem {
  href: string;
  label: string;
}

/** Navigation principale du site (ordre éditorial). */
export const NAVIGATION: NavigationItem[] = [
  { href: "/", label: "Accueil" },
  { href: "/roman", label: "Le Roman" },
  { href: "/chapitres", label: "Les 12 Chapitres" },
  { href: "/personnages", label: "Les Personnages" },
  { href: "/fes", label: "Explorer Fès" },
  { href: "/analyse", label: "Analyse Littéraire" },
  { href: "/academie", label: "L'Académie" },
  { href: "/a-propos", label: "À propos" },
];
