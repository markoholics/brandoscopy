import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 828, 1080, 1440, 1920, 2560],
    imageSizes: [16, 32, 64, 96, 128, 256, 384, 640],
    minimumCacheTTL: 31536000,
  },
};

export default nextConfig;
