import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Output as standalone for Electron
  output: 'standalone',
  
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.ncbi.nlm.nih.gov',
        pathname: '/pmc/**',
      },
    ],
    // Disable image optimization for Electron
    unoptimized: process.env.ELECTRON === 'true',
  },
  
  // Performance optimizations
  compress: true,
  poweredByHeader: false,
  
  // Experimental features for better performance
  experimental: {
    optimizePackageImports: ['framer-motion', 'gsap', '@heroicons/react'],
  },
};

export default nextConfig;
