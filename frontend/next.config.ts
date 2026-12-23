import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  async rewrites() {
    return [{ source: "/api/health", destination: "http://127.0.0.1:4000/health" }];
  },
};

export default nextConfig;
