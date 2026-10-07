import type { NextConfig } from "next";
import { entryLocale } from "./content/locales";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // "/" has no page of its own: it sends visitors to the entry locale.
        // 307 (temporary), because the entry locale changes when English ships.
        source: "/",
        destination: `/${entryLocale}`,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
