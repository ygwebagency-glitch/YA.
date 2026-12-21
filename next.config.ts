import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    qualities: [75, 78, 90],
  },
  async redirects() {
    return [
      {
        source: "/work/medistore",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/work/travelgo",
        destination: "/work",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
