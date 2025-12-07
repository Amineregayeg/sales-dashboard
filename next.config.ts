import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cloudtiktak.com',
        pathname: '/media/**',
      },
    ],
  },
};

export default nextConfig;
