import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  allowedDevOrigins: ['**.run.app', '127.0.0.1'],
  images: {
    unoptimized: true,
  },
  reactStrictMode: false, // Disable strict mode to reduce hydration warnings
};

export default nextConfig;
