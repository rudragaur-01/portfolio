import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 92 is used for the portrait and project screenshots.
    qualities: [75, 92],
  },
};

export default nextConfig;
