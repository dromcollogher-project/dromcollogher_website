import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
    ],
  },
  outputFileTracingRoot: process.cwd(),
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
