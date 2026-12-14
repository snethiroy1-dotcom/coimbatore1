import type { NextConfig } from "next";
import { indiaCities } from "./src/lib/india-cities";

const legacyAliases = [
  { source: "/bangalore-escorts", destination: "/cities/bengaluru" },
  { source: "/gurgaon-escorts", destination: "/cities/gurugram" },
  { source: "/calicut-escorts", destination: "/cities/kozhikode" },
  { source: "/trichy-escorts", destination: "/cities/tiruchirappalli" },
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...indiaCities.map((city) => ({
        source: `/${city.slug}-escorts`,
        destination: city.slug === "coimbatore" ? "/" : `/cities/${city.slug}`,
        permanent: true,
      })),
      ...legacyAliases.map((alias) => ({ ...alias, permanent: true })),
    ];
  },
};

export default nextConfig;
