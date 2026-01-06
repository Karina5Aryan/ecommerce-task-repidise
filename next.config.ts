import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // This is the wildcard to allow all domains
      },
    ],
  },
};

export default nextConfig;
