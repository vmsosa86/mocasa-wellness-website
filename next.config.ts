import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mocasawc.com",
      },
    ],
  },
};

export default nextConfig;
