import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   allowedDevOrigins: ["192.168.1.41", "172.20.147.224"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;