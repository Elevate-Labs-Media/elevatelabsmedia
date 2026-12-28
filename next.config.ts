import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    // output: 'export' means no server-side optimisation, so every asset is
    // pre-sized and converted to WebP at build time instead.
    unoptimized: true,
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
