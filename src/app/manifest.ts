import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "La Boîte à Merveilles — Ahmed Sefrioui",
    short_name: "La Boîte",
    description:
      "Expérience littéraire immersive autour de La Boîte à Merveilles d'Ahmed Sefrioui.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f1e3",
    theme_color: "#5e1224",
    lang: "fr",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
