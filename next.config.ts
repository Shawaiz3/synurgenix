import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,  
  images: {
    unoptimized: true,
    // Enable WebP format preference
    formats: ["image/webp"],
  },
  // Enable React strict mode for better performance debugging
  reactStrictMode: true,
  // Optimize CSS
  experimental: {
    optimizeCss: true,
  },
  // Enable compression
  compress: true,
};

export default nextConfig;
