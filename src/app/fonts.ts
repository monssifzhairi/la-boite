import localFont from "next/font/local";

/**
 * Polices auto-hébergées (fichiers woff2 locaux, licences OFL).
 * Seuls les poids réellement utilisés sont chargés :
 * - Cormorant Garamond 600/700 : titres et display
 * - Source Serif 4 400/600 : texte courant
 * - Jost 400/500 : interface et métadonnées
 * - Amiri 400/700 : accents arabes (sous-ensembles arabe + latin)
 */
export const displayFont = localFont({
  src: [
    {
      path: "../assets/fonts/cormorant-garamond-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../assets/fonts/cormorant-garamond-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-display",
  display: "swap",
  preload: true,
});

export const bodyFont = localFont({
  src: [
    {
      path: "../assets/fonts/source-serif-4-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/source-serif-4-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-body",
  display: "swap",
  preload: true,
});

export const uiFont = localFont({
  src: [
    {
      path: "../assets/fonts/jost-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/jost-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-ui",
  display: "swap",
  preload: true,
});

export const arabicFont = localFont({
  src: [
    {
      path: "../assets/fonts/amiri-arabic-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/amiri-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});
