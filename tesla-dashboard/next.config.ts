import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // CORS 우회를 위한 rewrites
  async rewrites() {
    return [
      {
        source: "/api/yahoo/:path*",
        destination: "https://query1.finance.yahoo.com/:path*",
      },
    ];
  },
  // 이미지 최적화
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
