import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The insurance site is hidden, not deleted. Remove these to bring it back.
  // Temporary (307) so browsers and search engines do not cache them for good.
  async redirects() {
    return ["/insurance", "/resources"].flatMap((base) => [
      { source: base, destination: "/", permanent: false },
      { source: `${base}/:path*`, destination: "/", permanent: false },
    ]);
  },
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  cacheComponents: true,
  partialPrefetching: true,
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
