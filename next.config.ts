import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.ncbi.nlm.nih.gov',
        pathname: '/pmc/**',
      },
    ],
  },
};

export default nextConfig;
