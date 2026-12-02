import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Declared so Turbopack builds accept a `webpack` hook used for `next dev --webpack` / `dev:poll`.
  turbopack: {},

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.licdn.com",
        pathname: "/dms/image/**",
      },
    ],
  },

  /**
   * File watching for `next dev --webpack` (and `npm run dev:poll`).
   * Default `npm run dev` uses Turbopack, which already Fast Refreshes on save.
   */
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        ...config.watchOptions,
        aggregateTimeout: 250,
        ...(process.env.WATCHPACK_POLLING === "true" ? { poll: 1000 } : {}),
      };
    }
    return config;
  },
};

export default nextConfig;
