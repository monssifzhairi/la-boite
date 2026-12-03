import type { MetadataRoute } from "next";

const BASE_URL = "https://la-boite-a-merveilles.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/a-propos", "/roman", "/chapitres", "/personnages", "/fes", "/analyse", "/academie"];
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-03"),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
