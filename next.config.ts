import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // Two root layouts leave no shared one for a regular `not-found.tsx`.
    globalNotFound: true,
  },
  images: {
    qualities: [75, 95],
  },
  async redirects() {
    return [
      // Locale paths used by the previous version of the site.
      { source: "/pt-BR", destination: "/pt", permanent: true },
      { source: "/pt-BR/:path*", destination: "/pt", permanent: true },
    ];
  },
};

export default nextConfig;
