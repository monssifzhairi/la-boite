import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Turbopack est le moteur par défaut de Next.js 16 (dev et build).
  // Configuration volontairement minimale : le site est statique et
  // ne dépend d'aucun service externe au runtime.
};

export default nextConfig;
